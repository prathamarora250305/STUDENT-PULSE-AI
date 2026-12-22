import { supabase } from '../services/supabase';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/$/, '');

const CACHE_PREFIX = 'sp_api_cache_v1:';
const PUBLIC_CACHE_TTL_MS = 30 * 60 * 1000; // 30 min for static reference catalogs
const USER_CACHE_TTL_MS = 2 * 60 * 1000; // 2 min for user-scoped GET endpoints
const SWR_STALE_MS = 20 * 1000; // Silently revalidate cached user data after 20s

const memoryCache = new Map();
const inFlightRequests = new Map();
let cachedSessionInfo = { userId: null, token: null, fetchedAt: 0 };

const NON_CACHEABLE_PREFIXES = ['/health', '/auth/status'];

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage;
    }
  } catch {
    // Ignore restricted storage environments
  }
  return null;
}

function readCacheEntry(cacheKey) {
  const now = Date.now();
  const mem = memoryCache.get(cacheKey);
  if (mem) {
    if (mem.expiresAt > now) return mem;
    memoryCache.delete(cacheKey);
  }
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(`${CACHE_PREFIX}${cacheKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.expiresAt > now) {
      memoryCache.set(cacheKey, parsed);
      return parsed;
    }
    storage.removeItem(`${CACHE_PREFIX}${cacheKey}`);
  } catch {
    // Ignore corrupted cache entries
  }
  return null;
}

function writeCacheEntry(cacheKey, data, ttlMs) {
  const now = Date.now();
  const entry = { data, cachedAt: now, expiresAt: now + ttlMs };
  memoryCache.set(cacheKey, entry);
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(`${CACHE_PREFIX}${cacheKey}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors; in-memory cache still works
  }
}

export function invalidateUserApiCache() {
  for (const key of Array.from(memoryCache.keys())) {
    if (key.startsWith('user:')) {
      memoryCache.delete(key);
    }
  }
  const storage = getStorage();
  if (!storage) return;
  try {
    for (let i = storage.length - 1; i >= 0; i -= 1) {
      const k = storage.key(i);
      if (k && k.startsWith(`${CACHE_PREFIX}user:`)) {
        storage.removeItem(k);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearSessionTokenCache() {
  cachedSessionInfo = { userId: null, token: null, fetchedAt: 0 };
}

export function getCachedProfileSync(userId) {
  if (!userId) return null;
  const entry = readCacheEntry(`user:${userId}:/profile`);
  return entry ? entry.data : null;
}

async function getSessionAuth() {
  if (!supabase) return { userId: null, token: null };
  const now = Date.now();
  if (cachedSessionInfo.token && now - cachedSessionInfo.fetchedAt < 10_000) {
    return cachedSessionInfo;
  }
  const { data } = await supabase.auth.getSession();
  const session = data?.session || null;
  cachedSessionInfo = {
    userId: session?.user?.id || null,
    token: session?.access_token || null,
    fetchedAt: now,
  };
  return cachedSessionInfo;
}

function isCacheableGet(path, method, bypassCache) {
  if (method !== 'GET' || bypassCache) return false;
  if (path.includes('regenerate=true')) return false;
  return !NON_CACHEABLE_PREFIXES.some((prefix) => path.startsWith(prefix));
}

async function performFetch(path, { method, body, headers, token }) {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const requestHeaders = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...headers,
  };
  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch (err) {
    throw new ApiError(
      'Unable to reach the StudentPulse AI backend server. Please check your connection and try again.',
      0,
      err
    );
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message = data?.detail || data?.message || `Request failed with status ${response.status}`;
    throw new ApiError(typeof message === 'string' ? message : JSON.stringify(message), response.status, data);
  }

  return data;
}

export async function apiRequest(path, options = {}) {
  const {
    method = 'GET',
    body,
    headers = {},
    requiresAuth = true,
    bypassCache = false,
    cacheTtlMs,
  } = options;

  const upperMethod = method.toUpperCase();
  const auth = requiresAuth ? await getSessionAuth() : { userId: null, token: null };
  const canCache = isCacheableGet(path, upperMethod, bypassCache);
  const scope = requiresAuth ? (auth.userId ? `user:${auth.userId}` : null) : 'public';
  const cacheKey = canCache && scope ? `${scope}:${path}` : null;
  const ttlMs = cacheTtlMs ?? (requiresAuth ? USER_CACHE_TTL_MS : PUBLIC_CACHE_TTL_MS);

  if (cacheKey) {
    const hit = readCacheEntry(cacheKey);
    if (hit) {
      // Stale-while-revalidate: refresh quietly in background if older than 20s
      if (requiresAuth && Date.now() - hit.cachedAt > SWR_STALE_MS && !inFlightRequests.has(cacheKey)) {
        const bgPromise = performFetch(path, { method: upperMethod, body, headers, token: auth.token })
          .then((freshData) => {
            writeCacheEntry(cacheKey, freshData, ttlMs);
            return freshData;
          })
          .catch(() => hit.data)
          .finally(() => inFlightRequests.delete(cacheKey));
        inFlightRequests.set(cacheKey, bgPromise);
      }
      return hit.data;
    }

    // Deduplicate concurrent identical GET requests
    if (inFlightRequests.has(cacheKey)) {
      return inFlightRequests.get(cacheKey);
    }
  }

  const requestPromise = performFetch(path, {
    method: upperMethod,
    body,
    headers,
    token: auth.token,
  }).then((data) => {
    if (cacheKey) {
      writeCacheEntry(cacheKey, data, ttlMs);
    } else if (upperMethod !== 'GET') {
      // Any mutation invalidates user-scoped cached GET responses so subsequent reads are fresh
      invalidateUserApiCache();
    }
    return data;
  });

  if (cacheKey) {
    inFlightRequests.set(cacheKey, requestPromise);
    requestPromise.finally(() => inFlightRequests.delete(cacheKey));
  }

  return requestPromise;
}

export const api = {
  // System & Auth
  health: () => apiRequest('/health', { requiresAuth: false }),
  authStatus: () => apiRequest('/auth/status', { requiresAuth: false }),
  authMe: () => apiRequest('/auth/me'),

  // Reference & Careers (long-lived public cache)
  academicOptions: () => apiRequest('/reference/academic-options', { requiresAuth: false }),
  careerCategories: () => apiRequest('/careers/categories', { requiresAuth: false }),
  jobRoles: (categoryId) =>
    apiRequest(categoryId ? `/job-roles?category_id=${categoryId}` : '/job-roles', { requiresAuth: false }),
  jobRoleDetail: (roleId) => apiRequest(`/job-roles/${roleId}`, { requiresAuth: false }),
  skills: () => apiRequest('/skills', { requiresAuth: false }),
  skillDetail: (skillId) => apiRequest(`/skills/${skillId}`, { requiresAuth: false }),
  competencyDomains: () => apiRequest('/competencies/domains', { requiresAuth: false }),
  competencies: ({ domainId, search, limit = 30, offset = 0 } = {}) => {
    const params = new URLSearchParams({ limit: String(limit), offset: String(offset) });
    if (domainId) params.set('domain_id', domainId);
    if (search) params.set('search', search);
    return apiRequest(`/competencies?${params.toString()}`, { requiresAuth: false });
  },
  competencyBenchmarks: ({ jobRoleId, domainId, priorityTier, limit = 30, offset = 0 } = {}) => {
    const params = new URLSearchParams({ limit: String(limit), offset: String(offset) });
    if (jobRoleId) params.set('job_role_id', jobRoleId);
    if (domainId) params.set('domain_id', domainId);
    if (priorityTier) params.set('priority_tier', priorityTier);
    return apiRequest(`/competencies/benchmarks?${params.toString()}`, { requiresAuth: false });
  },

  // Profile & Courses
  getProfile: (options = {}) => apiRequest('/profile', options),
  updateProfile: (payload) => apiRequest('/profile', { method: 'PATCH', body: payload }),
  completeOnboarding: (payload) => apiRequest('/profile/onboarding', { method: 'POST', body: payload }),

  coursesCatalog: () => apiRequest('/courses/catalog', { requiresAuth: false }),
  getCourses: () => apiRequest('/courses'),
  addCourse: (payload) => apiRequest('/courses', { method: 'POST', body: payload }),
  updateCourse: (courseId, payload) => apiRequest(`/courses/${courseId}`, { method: 'PATCH', body: payload }),
  deleteCourse: (courseId) => apiRequest(`/courses/${courseId}`, { method: 'DELETE' }),

  // Assessments
  startAssessment: (payload) => apiRequest('/assessments/start', { method: 'POST', body: payload }),
  getAssessment: (assessmentId) => apiRequest(`/assessments/${assessmentId}`),
  submitAssessment: (assessmentId, answers) =>
    apiRequest(`/assessments/${assessmentId}/submit`, { method: 'POST', body: { answers } }),
  assessmentResult: (assessmentId) => apiRequest(`/assessments/${assessmentId}/result`),
  assessmentHistory: () => apiRequest('/assessments/history'),

  // Intelligence, Curriculum, Roadmap & Dashboard
  skillAnalysis: () => apiRequest('/skill-analysis'),
  skillAnalysisHistory: () => apiRequest('/skill-analysis/history'),
  curriculumMapping: () => apiRequest('/curriculum-mapping'),
  getRoadmap: (regenerate = false) =>
    apiRequest(`/roadmap?regenerate=${regenerate ? 'true' : 'false'}`, { bypassCache: regenerate }),
  updateRoadmapTask: (taskId, payload) =>
    apiRequest(`/roadmap/tasks/${taskId}`, { method: 'PATCH', body: payload }),
  dashboardAnalytics: () => apiRequest('/analytics/dashboard'),
  skillProgress: () => apiRequest('/analytics/skill-progress'),

  // Voice Mock Interviews (AI Speech-to-Text + Evaluator)
  startMockInterview: (payload) => apiRequest('/interviews/start', { method: 'POST', body: payload }),
  mockInterviewHistory: () => apiRequest('/interviews/history'),
  getMockInterview: (interviewId) => apiRequest(`/interviews/${interviewId}`),
  transcribeInterviewAudio: (interviewId, turnId, audioBlob, filename = 'answer.webm') => {
    const fd = new FormData();
    fd.append('audio', audioBlob, filename);
    return apiRequest(`/interviews/${interviewId}/turns/${turnId}/transcribe`, {
      method: 'POST',
      body: fd,
    });
  },
  evaluateInterviewTurn: (interviewId, turnId, payload) =>
    apiRequest(`/interviews/${interviewId}/turns/${turnId}/evaluate`, {
      method: 'POST',
      body: payload,
    }),
  completeMockInterview: (interviewId) =>
    apiRequest(`/interviews/${interviewId}/complete`, { method: 'POST' }),

  // College Exam Formats & Subject Marks
  getExamFormats: () => apiRequest('/academic-marks/formats'),
  createExamFormat: (payload) => apiRequest('/academic-marks/formats', { method: 'POST', body: payload }),
  activateExamFormat: (formatId) =>
    apiRequest(`/academic-marks/formats/${formatId}/activate`, { method: 'POST' }),
  deleteExamFormat: (formatId) => apiRequest(`/academic-marks/formats/${formatId}`, { method: 'DELETE' }),
  academicMarksSummary: () => apiRequest('/academic-marks/summary'),
  upsertCourseMarks: (courseId, payload) =>
    apiRequest(`/academic-marks/courses/${courseId}`, { method: 'PUT', body: payload }),
  deleteCourseMark: (courseId, componentCode) =>
    apiRequest(`/academic-marks/courses/${courseId}/${encodeURIComponent(componentCode)}`, {
      method: 'DELETE',
    }),

  // GitHub Project Evaluation
  evaluateGithubProject: (payload) => apiRequest('/projects/evaluate', { method: 'POST', body: payload }),
  listEvaluatedProjects: () => apiRequest('/projects'),
  deleteEvaluatedProject: (evaluationId) => apiRequest(`/projects/${evaluationId}`, { method: 'DELETE' }),
};

"""StudentPulse AI FastAPI application entrypoint."""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.api import academic_marks, assessments, auth, careers, courses, intelligence, interviews, profile, projects
from app.core.config import get_settings
from app.core.database import get_engine

settings = get_settings()

app = FastAPI(
    title="StudentPulse AI API",
    description="Bridge the Gap Between Your Curriculum and Your Career.",
    version="1.0.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_PUBLIC_CACHEABLE_PREFIXES = (
    "/api/reference/",
    "/api/careers/",
    "/api/job-roles",
    "/api/skills",
    "/api/competencies",
    "/api/courses/catalog",
)


@app.middleware("http")
async def add_cache_control_headers(request: Request, call_next):
    """Attach Vercel CDN & browser cache headers to public read-only catalog endpoints."""
    response = await call_next(request)
    if request.method == "GET" and response.status_code == 200:
        path = request.url.path
        if any(path.startswith(prefix) for prefix in _PUBLIC_CACHEABLE_PREFIXES):
            response.headers.setdefault(
                "Cache-Control",
                "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
            )
        elif "Cache-Control" not in response.headers and path.startswith("/api/"):
            response.headers["Cache-Control"] = "private, no-store"
    return response


@app.get("/api/health", tags=["System"])
def health_check():
    """Report backend, database connectivity, and external configuration status."""
    db_connected = False
    db_error = None
    engine = get_engine()
    if engine is not None:
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            db_connected = True
        except Exception as exc:
            db_error = str(exc)

    return {
        "status": "ok",
        "database_connected": db_connected,
        "database_error": None if settings.environment == "production" else db_error,
        "supabase_configured": settings.is_supabase_configured,
        "ai_configured": settings.is_groq_configured or settings.is_gemini_configured,
        "speech_configured": settings.is_groq_configured,
    }


api_prefix = settings.api_prefix
app.include_router(auth.router, prefix=api_prefix)
app.include_router(profile.router, prefix=api_prefix)
app.include_router(courses.router, prefix=api_prefix)
app.include_router(careers.router, prefix=api_prefix)
app.include_router(assessments.router, prefix=api_prefix)
app.include_router(intelligence.router, prefix=api_prefix)
app.include_router(interviews.router, prefix=api_prefix)
app.include_router(academic_marks.router, prefix=api_prefix)
app.include_router(projects.router, prefix=api_prefix)

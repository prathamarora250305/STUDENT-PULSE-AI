import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';

function LegalShell({ title, updated, children }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="bg-white border-b border-[#E2E8F0] px-4 sm:px-8 h-16 flex items-center justify-between">
        <BrandLogo to="/" />
        <Link to="/" className="text-sm font-medium text-[#475569] hover:text-[#0F172A]">
          Back to Home
        </Link>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-8 py-10">
        <article className="sp-card p-6 sm:p-10 space-y-6 text-sm text-[#334155] leading-relaxed">
          <div className="border-b border-[#E2E8F0] pb-4">
            <h1 className="text-2xl font-bold text-[#0F172A]">{title}</h1>
            <p className="text-xs text-[#64748B] mt-1">Last updated: {updated}</p>
          </div>
          {children}
        </article>
      </main>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">1. Information We Collect</h2>
        <p>
          When you sign in to StudentPulse AI using Email or Google OAuth, we collect your name, email address,
          profile picture (if provided by Google), and the academic details you voluntarily submit (university,
          degree program, semester courses, diagnostic quiz responses, exam marks, mock interview transcripts,
          and public GitHub repository URLs).
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">2. How We Use Your Information</h2>
        <p>
          We use your data strictly to authenticate your account via Supabase Auth, compute curriculum-to-career
          skill benchmarks, generate personalized learning roadmaps, and provide AI-assisted study and interview
          feedback. We never sell or share your personal data with third-party advertisers.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">3. Data Storage & Security</h2>
        <p>
          Account credentials and student records are secured in Supabase PostgreSQL with Row Level Security
          (RLS) policies ensuring each student can only access their own records. All traffic is encrypted over HTTPS.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">4. Contact & Account Deletion</h2>
        <p>
          You may update your profile details at any time from your Settings page or contact the StudentPulse AI
          team (Team UnGoogle) to request account and data deletion.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsOfServicePage() {
  return (
    <LegalShell title="Terms of Service" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">1. Educational Purpose</h2>
        <p>
          StudentPulse AI is an educational career-readiness and skill-benchmarking platform built to help
          university students align coursework with industry skills. Recommendations, skill scores, and mock
          interview evaluations are advisory learning tools.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">2. User Accounts</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account and for the accuracy of the
          academic information you enter. Only submit public GitHub repositories that you have permission to evaluate.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#0F172A]">3. Acceptable Use</h2>
        <p>
          Do not attempt to abuse AI endpoints, bypass authentication or Row Level Security controls, or disrupt
          platform availability for other students.
        </p>
      </section>
    </LegalShell>
  );
}

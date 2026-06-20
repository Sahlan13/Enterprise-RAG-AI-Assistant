"use client";

import Link from "next/link";
import { SignInButton, useUser } from "@clerk/nextjs";
import { MessageSquare, BookOpen, ShieldCheck, Zap } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";

const features = [
  {
    icon: MessageSquare,
    title: "Ask in Plain English",
    description:
      "No need to dig through folders. Ask any question and get a precise answer sourced directly from company documents.",
  },
  {
    icon: Zap,
    title: "Instant, Accurate Answers",
    description:
      "Powered by retrieval-augmented generation — every response is grounded in your actual knowledge base, never fabricated.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Access-Controlled",
    description:
      "Only authorised employees can sign in. Document management is restricted to admins, keeping the knowledge base safe.",
  },
];

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-background font-[family-name:var(--font-roboto)]">

      {/* Ambient glows — subtle in both themes */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand/[0.08] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-brand/[0.05] blur-[140px]" />
      </div>

      <main className="relative z-10 flex flex-col flex-1">

        {/* ── Hero ── */}
        <section className="mx-auto w-full max-w-6xl px-6 pt-16 pb-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* Left — copy */}
            <div className="flex flex-col items-start">

              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5">
                <BookOpen className="h-3.5 w-3.5 text-brand" />
                <span className="text-xs font-medium text-muted-foreground tracking-wide">
                  Company Knowledge Assistant
                </span>
              </div>

              <h1 className="mb-4 font-bold leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-[3.25rem] text-foreground">
                Your company knowledge,{" "}
                <span className="text-brand">always at hand.</span>
              </h1>

              <p className="mb-7 max-w-[460px] text-base leading-relaxed text-muted-foreground">
                An AI-powered assistant that lets employees instantly find answers about company
                policies, procedures, documentation, and internal knowledge — without searching
                through folders.
              </p>

              <div className="flex flex-wrap gap-3">
                {isSignedIn ? (
                  <Link
                    href="/chat"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Query Knowledge Base
                  </Link>
                ) : (
                  <>
                    <SignInButton mode="modal">
                      <button className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-all hover:opacity-90 active:scale-[0.98]">
                        <MessageSquare className="h-4 w-4" />
                        Get Started
                      </button>
                    </SignInButton>
                    <SignInButton mode="modal">
                      <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-[0.98]">
                        Sign In
                      </button>
                    </SignInButton>
                  </>
                )}
              </div>
            </div>

            {/* Right — abstract knowledge-graph visual */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Outer container with soft border */}
              <div className="relative w-full max-w-[480px] aspect-[6/5] rounded-3xl border border-border bg-muted/30 overflow-hidden">
                {/* Vignette corners */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 rounded-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, transparent 55%, var(--background) 100%)",
                  }}
                />
                {/* The SVG visual */}
                <div className="absolute inset-0 p-4 text-foreground">
                  <HeroVisual />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── Divider ── */}
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* ── Features ── */}
        <section className="mx-auto w-full max-w-6xl px-6 py-14">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Why Nexus Query
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-brand/25"
              >
                <div className="mb-4 inline-flex rounded-xl bg-brand/10 p-2.5">
                  <Icon className="h-5 w-5 text-brand" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-16">
          <div className="rounded-2xl border border-brand/20 bg-brand/5 px-8 py-10 text-center">
            <h2 className="mb-2 text-xl font-bold text-foreground">
              Ready to find your answers?
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Sign in with your company account to start querying the Nexus knowledge base.
            </p>
            {isSignedIn ? (
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition-all hover:opacity-90"
              >
                <MessageSquare className="h-4 w-4" />
                Open Query
              </Link>
            ) : (
              <SignInButton mode="modal">
                <button className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition-all hover:opacity-90">
                  <MessageSquare className="h-4 w-4" />
                  Sign In to Get Started
                </button>
              </SignInButton>
            )}
          </div>
        </section>

      </main>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Nexus Query AI — Company Knowledge Assistant
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Next.js", "OpenAI", "Clerk", "Neon", "pgVector"].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

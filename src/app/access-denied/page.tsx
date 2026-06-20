import Link from "next/link";
import { ShieldX, MessageSquare, Home } from "lucide-react";

export default function AccessDenied() {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-background px-6 font-[family-name:var(--font-roboto)]">

      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-destructive/[0.05] blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-md text-center">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
          <ShieldX className="h-8 w-8 text-destructive" />
        </div>

        <h1 className="mb-3 text-2xl font-bold text-foreground">Access Denied</h1>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
          You don&apos;t have permission to access this page. Document management is
          restricted to administrators only.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/chat"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-all hover:opacity-90"
          >
            <MessageSquare className="h-4 w-4" />
            Go to Chat
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:text-foreground"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

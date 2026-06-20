"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  useUser,
} from "@clerk/nextjs";
import { ThemeToggle } from "@/components/theme-toggle";
import { MessageSquare, Upload, Home } from "lucide-react";

export const Navigation = () => {
  const { isSignedIn, user } = useUser();
  const pathname = usePathname();
  const isAdmin = user?.publicMetadata?.role === "admin";

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/chat", label: "Query", icon: MessageSquare },
    ...(isAdmin
      ? [{ href: "/upload", label: "Manage Docs", icon: Upload }]
      : []),
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md font-[family-name:var(--font-roboto)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

        {/* ── Logo / Brand ── */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          {/* Geometric brand mark */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M14 2 L24 8 L24 20 L14 26 L4 20 L4 8 Z"
              fill="var(--brand)"
              fillOpacity="0.15"
              stroke="var(--brand)"
              strokeWidth="1.5"
            />
            <path
              d="M14 2 L24 14 L14 14 Z"
              fill="var(--brand)"
              fillOpacity="0.35"
            />
            <circle cx="14" cy="14" r="3" fill="var(--brand)" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-foreground">
              Nexus <span className="text-brand">Query</span>
            </span>
            <span className="text-[9px] font-medium tracking-widest text-muted-foreground uppercase">
              AI
            </span>
          </div>
        </Link>

        {/* ── Centre nav links (signed-in only) ── */}
        {isSignedIn && (
          <div className="hidden sm:flex items-center gap-0.5">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all
                    ${active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        )}

        {/* ── Right: theme toggle + auth ── */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {!isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition-all hover:opacity-90 shadow-sm">
                  Get Started
                </button>
              </SignUpButton>
            </>
          ) : (
            <SignOutButton>
              <button className="rounded-lg border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:text-foreground">
                Sign Out
              </button>
            </SignOutButton>
          )}
        </div>
      </div>

      {/* ── Mobile nav row (signed-in) ── */}
      {isSignedIn && (
        <div className="flex sm:hidden items-center gap-1 px-4 pb-2 border-t border-border/50 pt-1.5">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all
                  ${active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

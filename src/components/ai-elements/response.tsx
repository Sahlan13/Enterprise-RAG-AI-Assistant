import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ResponseProps {
  children: ReactNode;
  className?: string;
  role?: string;
}

export function Response({ children, className, role }: ResponseProps) {
  const isUser = role === "user";
  return (
    <div
      className={cn(
        "text-sm leading-7",
        isUser
          ? "text-white"
          : "text-zinc-300 prose prose-sm prose-invert max-w-none prose-p:text-zinc-300 prose-strong:text-white prose-code:text-[#C6FF3B] prose-code:bg-white/5 prose-code:px-1 prose-code:rounded",
        className
      )}
    >
      {children}
    </div>
  );
}

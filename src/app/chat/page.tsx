"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { Upload, Search } from "lucide-react";
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  PromptInputFooter,
} from "@/components/ai-elements/prompt-input";
import { Loader } from "@/components/ai-elements/loader";

const EXAMPLE_QUERIES = [
  "What is our leave policy?",
  "How do I submit an expense report?",
  "What are the onboarding steps for new employees?",
];

export default function QueryPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";

  const handleSubmit = (message: PromptInputMessage) => {
    if (!message.text) return;
    sendMessage({ text: message.text });
    setInput("");
  };

  return (
    <div className="relative flex flex-col bg-background h-[calc(100vh-4rem)] font-[family-name:var(--font-roboto)]">

      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-brand/[0.05] blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-brand/[0.03] blur-[120px]" />
      </div>

      {/* Messages area */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <Conversation className="h-full">
          <ConversationContent className="px-4 py-6">

            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-5 pb-24">
                {/* Icon */}
                <div className="h-14 w-14 rounded-2xl bg-brand/10 flex items-center justify-center">
                  <Search className="h-6 w-6 text-brand" />
                </div>

                {/* Heading */}
                <div>
                  <p className="text-base font-semibold text-foreground mb-1">
                    Query the Nexus Knowledge Base
                  </p>
                  <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                    Ask anything about company policies, procedures, or internal documentation.
                  </p>
                </div>

                {/* Example queries */}
                <div className="flex flex-col gap-2 w-full max-w-sm">
                  {EXAMPLE_QUERIES.map((q) => (
                    <button
                      key={q}
                      onClick={() => {
                        sendMessage({ text: q });
                      }}
                      className="rounded-xl border border-border bg-muted px-4 py-2.5 text-left text-sm text-muted-foreground transition-all hover:border-brand/30 hover:text-foreground hover:bg-muted/80"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map(message => (
              <div key={message.id} className="mx-auto max-w-3xl">
                {message.parts.map((part, i) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <Fragment key={`${message.id}-${i}`}>
                          <Message from={message.role} className="mb-6">
                            <MessageContent>
                              {message.role === "user" ? (
                                <p className="text-sm leading-7 text-foreground">{part.text}</p>
                              ) : (
                                <MessageResponse
                                  className="text-sm leading-7 text-foreground/80
                                    prose prose-sm dark:prose-invert max-w-none
                                    prose-p:leading-7
                                    prose-strong:text-foreground prose-strong:font-semibold
                                    prose-ul:my-2 prose-ul:space-y-1
                                    prose-ol:my-2 prose-ol:space-y-1
                                    prose-headings:text-foreground prose-headings:font-semibold
                                    prose-code:text-brand prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
                                    prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-xl"
                                >
                                  {part.text}
                                </MessageResponse>
                              )}
                            </MessageContent>
                          </Message>
                        </Fragment>
                      );
                    default:
                      return null;
                  }
                })}
              </div>
            ))}

            {(status === "submitted" || status === "streaming") && (
              <div className="mx-auto max-w-3xl">
                <Loader />
              </div>
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
      </div>

      {/* Input bar */}
      <div className="relative z-10 border-t border-border bg-background/90 backdrop-blur-md px-4 py-4">
        <div className="mx-auto max-w-3xl">

          {/* Admin: Manage Docs shortcut */}
          {isAdmin && (
            <div className="mb-3 flex justify-end">
              <Link
                href="/upload"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:text-foreground hover:bg-muted/80"
              >
                <Upload className="h-3.5 w-3.5" />
                Manage Documents
              </Link>
            </div>
          )}

          <PromptInput onSubmit={handleSubmit}>
            <PromptInputBody className="bg-muted border border-border rounded-2xl px-4 py-2 focus-within:border-brand/40 transition-colors">
              <PromptInputTextarea
                value={input}
                onChange={e => setInput(e.target.value)}
                className="bg-transparent text-foreground placeholder:text-muted-foreground resize-none text-sm leading-relaxed"
                placeholder="Ask a question about Nexus company knowledge…"
              />
            </PromptInputBody>
            <PromptInputFooter className="mt-2 flex items-center justify-between">
              <PromptInputTools />
              <PromptInputSubmit
                disabled={!input && !status}
                status={status}
                className="bg-brand text-brand-foreground font-semibold text-xs px-4 py-2 rounded-xl hover:opacity-90 shadow-sm transition-all disabled:opacity-40"
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}

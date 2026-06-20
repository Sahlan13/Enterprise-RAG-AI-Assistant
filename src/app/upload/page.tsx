"use client";

import { useState } from "react";
import Link from "next/link";
import { processPdfFile } from "./actions";
import {
  Loader2,
  Upload,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  FileText,
} from "lucide-react";

export default function PDFUpload() {
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const result = await processPdfFile(formData);

      if (result.success) {
        setMessage({
          type: "success",
          text: result.message || "PDF processed successfully",
        });
        e.target.value = "";
      } else {
        setMessage({
          type: "error",
          text: result.error || "Failed to process PDF",
        });
      }
    } catch {
      setMessage({
        type: "error",
        text: "An error occurred while processing the PDF",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-background font-[family-name:var(--font-roboto)]">

      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 h-[400px] w-[400px] rounded-full bg-brand/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 right-1/3 h-[300px] w-[300px] rounded-full bg-brand/[0.04] blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-6 py-16">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10">
            <Upload className="h-6 w-6 text-brand" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Upload Documents
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add PDFs to the company knowledge base. They will be instantly available for employees to query.
          </p>
        </div>

        {/* Upload card */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          {/* Drop zone */}
          <label
            htmlFor="pdf-upload"
            className={`group flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-all duration-200 cursor-pointer
              ${isLoading
                ? "border-border opacity-50 cursor-not-allowed"
                : "border-border hover:border-brand/40 hover:bg-brand/[0.03]"
              }`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10">
              {isLoading
                ? <Loader2 className="h-7 w-7 text-brand animate-spin" />
                : <Upload className="h-7 w-7 text-brand" />
              }
            </div>

            {isLoading ? (
              <div>
                <p className="text-sm font-medium text-foreground">Processing…</p>
                {fileName && (
                  <p className="mt-1 text-xs text-muted-foreground truncate max-w-xs">{fileName}</p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-sm font-medium text-foreground">
                  <span className="text-brand">Click to upload</span> or drag & drop
                </p>
                <p className="mt-1 text-xs text-muted-foreground">PDF files only · Max 20 MB</p>
              </div>
            )}

            <input
              id="pdf-upload"
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              disabled={isLoading}
              className="sr-only"
            />
          </label>

          {/* Status message */}
          {message && (
            <div className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3
              ${message.type === "success"
                ? "border-brand/20 bg-brand/[0.05]"
                : "border-destructive/20 bg-destructive/[0.05]"
              }`}
            >
              {message.type === "success"
                ? <CheckCircle className="h-5 w-5 shrink-0 text-brand mt-0.5" />
                : <AlertCircle className="h-5 w-5 shrink-0 text-destructive mt-0.5" />
              }
              <div>
                <p className={`text-sm font-medium ${message.type === "success" ? "text-brand" : "text-destructive"}`}>
                  {message.type === "success" ? "Upload successful" : "Upload failed"}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{message.text}</p>
              </div>
            </div>
          )}

          {/* File name preview */}
          {fileName && !isLoading && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-2.5">
              <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="text-xs text-muted-foreground truncate">{fileName}</span>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="mt-6 flex gap-3">
          <Link
            href="/chat"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-all hover:opacity-90"
          >
            <MessageSquare className="h-4 w-4" />
            Go to Chat
          </Link>
          <Link
            href="/"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-muted px-5 py-3 text-sm font-medium text-muted-foreground transition-all hover:text-foreground"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

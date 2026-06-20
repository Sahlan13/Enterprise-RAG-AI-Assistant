"use server";

import pdf from "pdf-parse";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db-config";
import { documents } from "@/lib/db-schema";
import { generateEmbeddings } from "@/lib/embeddings";
import { chunkContent } from "@/lib/chunking";

export async function processPdfFile(formData: FormData) {
  // ── Server-side admin authorization ──
  const { sessionClaims } = await auth();
  if (sessionClaims?.metadata?.role !== "admin") {
    return {
      success: false,
      error: "Unauthorized: only admins can upload documents.",
    };
  }

  try {
    const file = formData.get("pdf") as File;

    // Convert File to Buffer and extract text
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let data;
    try {
      data = await pdf(buffer);
    } catch (pdfError: unknown) {
      const msg = pdfError instanceof Error ? pdfError.message : String(pdfError);
      if (msg.includes("XRef") || msg.includes("bad XRef") || msg.includes("FormatError")) {
        return {
          success: false,
          error:
            "This PDF appears to be corrupted or was saved in an unsupported format. " +
            "Try re-exporting it from the original application (e.g. Save As → PDF) and upload again.",
        };
      }
      throw pdfError;
    }

    if (!data.text || data.text.trim().length === 0) {
      return {
        success: false,
        error:
          "No readable text found in this PDF. It may be a scanned image — " +
          "try a text-based PDF or convert it with OCR first.",
      };
    }

    // Chunk the text
    const chunks = await chunkContent(data.text);

    // Generate embeddings
    const embeddings = await generateEmbeddings(chunks);

    // Store in database
    const records = chunks.map((chunk, index) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    // Clear previous documents before inserting the new one
    await db.delete(documents);

    await db.insert(documents).values(records);

    return {
      success: true,
      message: `Created ${records.length} searchable chunks`,
    };
  } catch (error) {
    console.error("PDF processing error:", error);
    return {
      success: false,
      error: "Failed to process PDF",
    };
  }
}

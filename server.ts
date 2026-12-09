import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  createPartFromUri,
} from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "30mb" }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the server environment.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const extractionSchema = {
  type: Type.OBJECT,
  properties: {
    deckTitle: {
      type: Type.STRING,
      description: "Title of the document or study deck based on the PDF or text content.",
    },
    scopeSummary: {
      type: Type.STRING,
      description: "Short summary of the modules or chapters covered in this extraction.",
    },
    modulesFound: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Normalized list of module labels extracted, e.g. ['Module 3', 'Module 4', 'Module 5'].",
    },
    terms: {
      type: Type.ARRAY,
      description:
        "Exhaustive universal list of every human name, event, defined term, and list item found in the target modules.",
      items: {
        type: Type.OBJECT,
        properties: {
          term: {
            type: Type.STRING,
            description: "The exact term, human name, event name, or list item text.",
          },
          category: {
            type: Type.STRING,
            description: "Must be exactly one of: 'person', 'event', 'term', or 'list_item'.",
          },
          module: {
            type: Type.STRING,
            description: "Module label where this item appears, e.g. 'Module 3', 'Module 4', or 'Module 5'.",
          },
          lesson: {
            type: Type.STRING,
            description: "Lesson, section, or chapter heading where this item appears, e.g. 'Lesson 1: Concept of Conflict'.",
          },
          definition: {
            type: Type.STRING,
            description:
              "Specific meaning, definition, role, distinguishing trait, statistic, or significance stated in the source text—never just 'Item in list'.",
          },
          listGroup: {
            type: Type.STRING,
            description: "If category is 'list_item' or part of a numbered/bulleted list, the title of that parent list.",
          },
          clue: {
            type: Type.STRING,
            description:
              "Unambiguous identification quiz clue WITH concrete specifiers (meaning, distinguishing criterion, example, statistic, or ordinal position + function) and NEVER containing the answer text or generic 'Listed under <list>' phrasing.",
          },
          aliases: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Accepted alternate spellings, acronyms, or short forms (e.g. surname for a person).",
          },
          sourceExcerpt: {
            type: Type.STRING,
            description: "Optional date, section heading, or brief context anchor from the text.",
          },
        },
        required: ["term", "category", "module", "definition", "clue"],
      },
    },
    enumerationLists: {
      type: Type.ARRAY,
      description:
        "Every numbered, bulleted, or explicit multi-item list found in the target modules for enumeration quizzes.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: "Clear prompt/title for the list, e.g. 'Five Stages of...' or 'Key Causes of...'.",
          },
          module: {
            type: Type.STRING,
            description: "Module label where this list appears, e.g. 'Module 3'.",
          },
          lesson: {
            type: Type.STRING,
            description: "Lesson or section heading where this list appears, e.g. 'Lesson 2: Conflict vs. Violence'.",
          },
          ordered: {
            type: Type.BOOLEAN,
            description: "True if sequence or chronological order matters; false if any order is valid.",
          },
          items: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Every exact item text belonging to this list.",
          },
          context: {
            type: Type.STRING,
            description: "Short note explaining what this list represents in the module.",
          },
        },
        required: ["title", "module", "ordered", "items", "context"],
      },
    },
  },
  required: ["deckTitle", "scopeSummary", "modulesFound", "terms", "enumerationLists"],
};

function buildSystemInstruction(moduleRange: string): string {
  return `You are a meticulous academic indexer and study-guide architect.
Your job is to extract an EXHAUSTIVE inventory of study items from the user's source document restricted to the requested module scope: "${moduleRange}".

Strict Extraction Rules:
1. SCOPE & LESSONS: Focus strictly on ${moduleRange}. If the document uses "Unit", "Chapter", "Lesson", or "Module" headings, map modules 3 through 5 (or whatever matches "${moduleRange}") accurately, and populate "lesson" with the specific Lesson or Section heading (e.g. "Lesson 1: Concept of Conflict") for each term and list. If the provided snippet has no explicit module numbers, label items with the closest section/module heading or "${moduleRange}".
2. HUMAN NAMES (category: "person"): Extract EVERY human name mentioned (authors, historical figures, scientists, leaders, thinkers, witnesses, etc.). Include their role or contribution in "definition". Include surname-only or common short forms in "aliases".
3. EVENTS (category: "event"): Extract EVERY historical, scientific, or procedural event, movement, treaty, battle, conference, milestone, or incident. Include dates and significance in "definition".
4. DEFINED TERMS (category: "term"): Extract EVERY concept, vocabulary word, theory, principle, acronym, or phrase that is defined or explained in the text.
5. LIST ITEMS & ENUMERATIONS (category: "list_item" AND "enumerationLists"): Find EVERY bulleted list, numbered list, classification, stages, types, causes, characteristics, or grouped items in the text.
   - Add the complete list to "enumerationLists" with its exact title and every item string.
   - ALSO add each individual list item text into "terms" with category: "list_item" and listGroup set to the list's title so the Universal Terms List truly contains every single item found!
6. CLUES & SPECIFIERS (CRITICAL FOR QUIZ QUALITY): Write each "clue" and "definition" so every question is unambiguously solvable WITHOUT guessing among sibling list items:
   - NEVER write generic clues like "Listed under <list title>" or "Item in <list>"!
   - Every clue (especially for "list_item") MUST include concrete specifiers from the text: what that specific item means, its distinguishing feature/criterion/example/statistic, or (for ordered steps/stages) its step number AND specific function/neighbor context.
   - Never include the exact answer word/name inside "clue".
7. DO NOT INVENT OR HALLUCINATE terms not present in the source PDF/text. Be thorough and faithful to the document.`;
}

async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0],
  maxRetries = 3
) {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const is503 =
        msg.includes("503") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("high demand");
      const is429 = msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED");

      if (is503 && attempt === 1) {
        try {
          const fallbackConfig = params.config
            ? { ...params.config }
            : undefined;
          if (fallbackConfig && "thinkingConfig" in fallbackConfig) {
            delete fallbackConfig.thinkingConfig;
          }
          return await ai.models.generateContent({
            ...params,
            model: "gemini-3.1-flash-lite",
            config: fallbackConfig,
          });
        } catch (fallbackErr: unknown) {
          console.error("Fallback model error:", fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr));
        }
      }

      if ((!is503 && !is429) || attempt === maxRetries) {
        throw err;
      }
      const delayMs = 2000 * Math.pow(2, attempt);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw lastError;
}

function handleGeminiError(error: unknown, res: Response) {
  const err = error as { message?: string; status?: number };
  const message = err?.message || "Failed to extract terms from document.";
  console.error("Extraction error:", message);

  if (message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")) {
    res.status(403).json({
      error: "Gemini API key permission issue. Please verify GEMINI_API_KEY in Settings > Secrets.",
    });
    return;
  }

  if (message.includes("RESOURCE_EXHAUSTED")) {
    res.status(429).json({
      error: "Rate limit reached while analyzing the PDF. Please wait a moment and try again.",
    });
    return;
  }

  res.status(500).json({ error: message });
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/extract-terms", async (req: Request, res: Response) => {
  try {
    const {
      pdfBase64,
      rawText,
      fileName,
      moduleRange = "Modules 3 to 5",
    } = req.body as {
      pdfBase64?: string;
      rawText?: string;
      fileName?: string;
      moduleRange?: string;
    };

    if (!pdfBase64 && (!rawText || !rawText.trim())) {
      res.status(400).json({
        error: "Please upload a PDF file or paste source text to extract terms.",
      });
      return;
    }

    const ai = getGeminiClient();
    const userPrompt = `Document filename: ${fileName || "Uploaded Study Material"}
Target scope: ${moduleRange}

Extract all human names, events, terms given meaning in the text, and all texts that are part of lists in the target modules. Return complete structured JSON.`;

    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [];

    if (pdfBase64) {
      const cleanedBase64 = pdfBase64.includes(",")
        ? pdfBase64.split(",")[1]
        : pdfBase64;
      parts.push({
        inlineData: {
          mimeType: "application/pdf",
          data: cleanedBase64,
        },
      });
    }

    if (rawText && rawText.trim()) {
      parts.push({
        text: `SOURCE TEXT:\n${rawText.trim()}`,
      });
    }

    parts.push({ text: userPrompt });

    const response = await generateContentWithRetry(ai, {
      model: "gemini-4-hydrogen",
      contents: { parts },
      config: {
        systemInstruction: buildSystemInstruction(moduleRange),
        responseMimeType: "application/json",
        responseSchema: extractionSchema,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const rawJson = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawJson);

    res.json(parsed);
  } catch (error: unknown) {
    handleGeminiError(error, res);
  }
});

// Chunked binary upload for oversized scanned PDFs (> proxy single-request limits)
const UPLOAD_TMP_DIR = path.join(os.tmpdir(), "lexicon-recall-uploads");
if (!fs.existsSync(UPLOAD_TMP_DIR)) {
  fs.mkdirSync(UPLOAD_TMP_DIR, { recursive: true });
}

function sanitizeUploadId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

app.post(
  "/api/upload-pdf-chunk",
  express.raw({ type: "application/octet-stream", limit: "15mb" }),
  (req: Request, res: Response) => {
    try {
      const uploadId = sanitizeUploadId(String(req.query.uploadId || ""));
      const chunkIndex = Number(req.query.chunkIndex ?? -1);
      if (!uploadId || Number.isNaN(chunkIndex) || chunkIndex < 0) {
        res.status(400).json({ error: "Invalid upload chunk metadata." });
        return;
      }

      const filePath = path.join(UPLOAD_TMP_DIR, `${uploadId}.pdf`);
      const chunkBuffer = Buffer.isBuffer(req.body)
        ? req.body
        : Buffer.from(req.body);

      if (chunkIndex === 0) {
        fs.writeFileSync(filePath, chunkBuffer);
      } else {
        fs.appendFileSync(filePath, chunkBuffer);
      }

      res.json({ ok: true, chunkIndex });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Chunk upload failed.";
      res.status(500).json({ error: msg });
    }
  }
);

app.post("/api/extract-pdf-file", async (req: Request, res: Response) => {
  const {
    uploadId: rawUploadId,
    fileName = "Uploaded PDF",
    moduleRange = "Modules 3 to 5",
  } = req.body as {
    uploadId?: string;
    fileName?: string;
    moduleRange?: string;
  };

  const uploadId = sanitizeUploadId(String(rawUploadId || ""));
  const filePath = path.join(UPLOAD_TMP_DIR, `${uploadId}.pdf`);

  if (!uploadId || !fs.existsSync(filePath)) {
    res.status(400).json({ error: "Uploaded PDF chunks not found on server." });
    return;
  }

  let uploadedRemoteName: string | undefined;

  try {
    const ai = getGeminiClient();

    const uploadedFile = await ai.files.upload({
      file: filePath,
      config: {
        mimeType: "application/pdf",
        displayName: fileName,
      },
    });

    uploadedRemoteName = uploadedFile.name;

    let fileState = uploadedFile.state;
    let fileUri = uploadedFile.uri;
    let attempts = 0;

    while (fileState === "PROCESSING" && attempts < 30 && uploadedRemoteName) {
      await new Promise((r) => setTimeout(r, 1500));
      const check = await ai.files.get({ name: uploadedRemoteName });
      fileState = check.state;
      fileUri = check.uri;
      attempts++;
    }

    if (fileState === "FAILED" || !fileUri) {
      throw new Error("Gemini could not process the uploaded PDF file.");
    }

    const pdfPart = createPartFromUri(fileUri, "application/pdf");
    const userPrompt = `Document filename: ${fileName}
Target scope: ${moduleRange}

Extract all human names, events, terms given meaning in the text, and all texts that are part of lists in the target modules. Return complete structured JSON.`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-4-hydrogen",
      contents: [pdfPart, userPrompt],
      config: {
        systemInstruction: buildSystemInstruction(moduleRange),
        responseMimeType: "application/json",
        responseSchema: extractionSchema,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const rawJson = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawJson);

    res.json(parsed);
  } catch (error: unknown) {
    handleGeminiError(error, res);
  } finally {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch {
      // Ignore cleanup error
    }
    if (uploadedRemoteName) {
      try {
        const ai = getGeminiClient();
        await ai.files.delete({ name: uploadedRemoteName });
      } catch {
        // Ignore remote cleanup error
      }
    }
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lexicon Recall server listening on http://localhost:${PORT}`);
  });
}

startServer();

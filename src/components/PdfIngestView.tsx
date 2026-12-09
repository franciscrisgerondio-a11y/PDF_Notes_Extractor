import React, { useRef, useState } from "react";
import {
  FileUp,
  FileText,
  Sparkles,
  Trash2,
  BookOpen,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import type { EnumerationList, StudyDeck, StudyTerm, TermCategory } from "../types/study";
import { extractTextFromPdfClient } from "../utils/pdfReader";

interface PdfIngestViewProps {
  decks: StudyDeck[];
  activeDeckId: string | null;
  onSelectDeck: (deckId: string) => void;
  onDeleteDeck: (deckId: string) => void;
  onDeckCreated: (deck: StudyDeck) => void;
  onLoadSampleDeck: () => void;
}

const VALID_CATEGORIES = new Set<TermCategory>([
  "person",
  "event",
  "term",
  "list_item",
]);

function normalizeCategory(raw: string): TermCategory {
  const lower = (raw || "").toLowerCase().trim();
  if (VALID_CATEGORIES.has(lower as TermCategory)) {
    return lower as TermCategory;
  }
  if (lower.includes("person") || lower.includes("name") || lower.includes("human")) {
    return "person";
  }
  if (lower.includes("event")) return "event";
  if (lower.includes("list")) return "list_item";
  return "term";
}

export const PdfIngestView: React.FC<PdfIngestViewProps> = ({
  decks,
  activeDeckId,
  onSelectDeck,
  onDeleteDeck,
  onDeckCreated,
  onLoadSampleDeck,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [inputMode, setInputMode] = useState<"pdf" | "text">("pdf");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState("");
  const [moduleRange, setModuleRange] = useState("Modules 3 to 5");
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [progressLabel, setProgressLabel] = useState<string>("Indexing Modules…");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleFilePicked = (file: File | null) => {
    setErrorMsg(null);
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Please select a valid PDF file (.pdf).");
      return;
    }
    if (file.size > 200 * 1024 * 1024) {
      setErrorMsg("PDF exceeds the 200 MB limit.");
      return;
    }
    setSelectedFile(file);
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Could not read the selected PDF file."));
      reader.readAsDataURL(file);
    });
  };

  const parseApiJson = async (resp: Response): Promise<Record<string, unknown>> => {
    const text = await resp.text();
    try {
      return JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new Error(
        "PDF AI extraction requires the Node backend server (not available on static GitHub Pages hosting). All Study, Universal List, Enumerations, and Quiz tabs still work offline."
      );
    }
  };

  const uploadLargePdfInChunks = async (
    file: File,
    scope: string
  ): Promise<Record<string, unknown>> => {
    const chunkSize = 4 * 1024 * 1024; // 4 MB chunks safely under proxy caps
    const totalChunks = Math.ceil(file.size / chunkSize);
    const uploadId = `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    for (let idx = 0; idx < totalChunks; idx++) {
      setProgressLabel(`Uploading PDF part ${idx + 1} of ${totalChunks}…`);
      const slice = file.slice(idx * chunkSize, (idx + 1) * chunkSize);
      const chunkResp = await fetch(
        `/api/upload-pdf-chunk?uploadId=${encodeURIComponent(uploadId)}&chunkIndex=${idx}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/octet-stream" },
          body: slice,
        }
      );
      if (!chunkResp.ok) {
        const errData = await parseApiJson(chunkResp);
        throw new Error(String(errData.error || "Failed to upload PDF chunk."));
      }
    }

    setProgressLabel("Analyzing PDF with Gemini…");
    const finalizeResp = await fetch("/api/extract-pdf-file", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uploadId,
        fileName: file.name,
        moduleRange: scope,
      }),
    });

    const data = await parseApiJson(finalizeResp);
    if (!finalizeResp.ok) {
      throw new Error(String(data.error || "Failed to analyze uploaded PDF."));
    }
    return data;
  };

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (inputMode === "pdf" && !selectedFile) {
      setErrorMsg("Choose or drop a PDF file first.");
      return;
    }
    if (inputMode === "text" && !rawText.trim()) {
      setErrorMsg("Paste the text from Modules 3 to 5 first.");
      return;
    }

    const scope = moduleRange.trim() || "Modules 3 to 5";
    setIsExtracting(true);
    setProgressLabel("Reading PDF…");

    try {
      let data: Record<string, unknown>;

      if (inputMode === "pdf" && selectedFile) {
        // Step 1: Try fast local PDF text extraction (handles huge PDFs with embedded images in seconds)
        let extractedText = "";
        let charsPerPage = 0;

        try {
          const pdfResult = await extractTextFromPdfClient(
            selectedFile,
            (page, total) => {
              setProgressLabel(`Scanning page ${page} of ${total}…`);
            }
          );
          extractedText = pdfResult.text;
          charsPerPage = pdfResult.charsPerPage;
        } catch {
          // If client PDF.js fails on an exotic PDF, fall back to binary upload
          extractedText = "";
          charsPerPage = 0;
        }

        if (extractedText.trim().length >= 300 && charsPerPage >= 40) {
          setProgressLabel("Indexing Modules 3–5 terms…");
          const response = await fetch("/api/extract-terms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              rawText: extractedText,
              fileName: selectedFile.name,
              moduleRange: scope,
            }),
          });
          const json = await parseApiJson(response);
          if (!response.ok) {
            throw new Error(String(json.error || "Extraction failed."));
          }
          data = json;
        } else if (selectedFile.size <= 14 * 1024 * 1024) {
          // Scanned PDF under 14 MB -> inline multimodal Gemini request
          setProgressLabel("Reading scanned pages…");
          const pdfBase64 = await readFileAsBase64(selectedFile);
          const response = await fetch("/api/extract-terms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              pdfBase64,
              fileName: selectedFile.name,
              moduleRange: scope,
            }),
          });
          const json = await parseApiJson(response);
          if (!response.ok) {
            throw new Error(String(json.error || "Extraction failed."));
          }
          data = json;
        } else {
          // Large scanned PDF (>14 MB) -> chunked upload + Gemini Files API
          data = await uploadLargePdfInChunks(selectedFile, scope);
        }
      } else {
        setProgressLabel("Indexing Modules 3–5 terms…");
        const response = await fetch("/api/extract-terms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rawText,
            fileName: "Pasted Study Notes",
            moduleRange: scope,
          }),
        });
        const json = await parseApiJson(response);
        if (!response.ok) {
          throw new Error(String(json.error || "Extraction failed."));
        }
        data = json;
      }

      const nowId = `deck-${Date.now()}`;
      const rawTerms = Array.isArray(data.terms) ? data.terms : [];
      const rawLists = Array.isArray(data.enumerationLists) ? data.enumerationLists : [];

      const terms: StudyTerm[] = rawTerms
        .map((t: Record<string, unknown>, idx: number) => ({
          id: `${nowId}-t-${idx}`,
          term: String(t.term || "").trim(),
          category: normalizeCategory(String(t.category || "term")),
          module: String(t.module || "Module 3").trim(),
          lesson: t.lesson ? String(t.lesson).trim() : undefined,
          definition: String(t.definition || "").trim(),
          listGroup: t.listGroup ? String(t.listGroup).trim() : undefined,
          clue: String(t.clue || t.definition || "").trim(),
          aliases: Array.isArray(t.aliases)
            ? t.aliases.map((a) => String(a).trim()).filter(Boolean)
            : undefined,
          sourceExcerpt: t.sourceExcerpt ? String(t.sourceExcerpt).trim() : undefined,
          mastery: "unstudied" as const,
          correctCount: 0,
          attemptCount: 0,
        }))
        .filter((t: StudyTerm) => t.term.length > 0);

      const existingTermKeys = new Set(
        terms.map((t) => `${t.term.toLowerCase()}::${(t.listGroup || "").toLowerCase()}`)
      );

      const enumerationLists: EnumerationList[] = rawLists
        .map((l: Record<string, unknown>, idx: number) => {
          const title = String(l.title || `List ${idx + 1}`).trim();
          const mod = String(l.module || "Module 3").trim();
          const lesson = l.lesson ? String(l.lesson).trim() : undefined;
          const context = String(l.context || "").trim();
          const items = Array.isArray(l.items)
            ? l.items.map((x) => String(x).trim()).filter(Boolean)
            : [];

          const isOrdered = Boolean(l.ordered);
          items.forEach((itemText, itemIdx) => {
            const key = `${itemText.toLowerCase()}::${title.toLowerCase()}`;
            const plainKey = `${itemText.toLowerCase()}::`;
            if (!existingTermKeys.has(key) && !existingTermKeys.has(plainKey)) {
              existingTermKeys.add(key);
              const words = itemText.split(/\s+/).filter(Boolean);
              const firstChar = itemText.trim().charAt(0).toUpperCase();
              const slotLabel = isOrdered
                ? `Step ${itemIdx + 1} of ${items.length}`
                : `Entry ${itemIdx + 1} of ${items.length}`;
              const neighborCue =
                isOrdered && items.length > 1
                  ? itemIdx === 0
                    ? `first item before "${items[1]}"`
                    : itemIdx === items.length - 1
                    ? `final item following "${items[itemIdx - 1]}"`
                    : `between "${items[itemIdx - 1]}" and "${items[itemIdx + 1]}"`
                  : `${words.length} ${words.length === 1 ? "word" : "words"}, starts with "${firstChar}"`;

              terms.push({
                id: `${nowId}-li-${idx}-${itemIdx}`,
                term: itemText,
                category: "list_item",
                module: mod,
                lesson,
                listGroup: title,
                definition: context
                  ? `${slotLabel} in "${title}" (${context}) — ${words.length} ${words.length === 1 ? "word" : "words"}, starts with "${firstChar}".`
                  : `${slotLabel} in "${title}" (${neighborCue}).`,
                clue: `${title} (${mod}) · ${slotLabel} (${neighborCue}).`,
                sourceExcerpt: context || undefined,
                mastery: "unstudied",
                correctCount: 0,
                attemptCount: 0,
              });
            }
          });

          return {
            id: `${nowId}-e-${idx}`,
            title,
            module: mod,
            lesson,
            ordered: Boolean(l.ordered),
            items,
            context,
            mastery: "unstudied" as const,
            correctCount: 0,
            attemptCount: 0,
          };
        })
        .filter((l: EnumerationList) => l.items.length > 0);

      if (terms.length === 0 && enumerationLists.length === 0) {
        throw new Error(
          "No terms or lists matched that module range. Try broadening the scope (e.g., 'All Modules') or verifying the PDF content."
        );
      }

      const modulesSet = new Set<string>(
        Array.isArray(data.modulesFound)
          ? data.modulesFound.map((m: unknown) => String(m).trim()).filter(Boolean)
          : []
      );
      terms.forEach((t) => modulesSet.add(t.module));
      enumerationLists.forEach((l) => modulesSet.add(l.module));

      const newDeck: StudyDeck = {
        id: nowId,
        deckTitle: String(data.deckTitle || selectedFile?.name || "Study Deck").trim(),
        scopeSummary: String(data.scopeSummary || scope).trim(),
        sourceFileName: selectedFile?.name || "Pasted Text",
        createdAt: new Date().toISOString(),
        modulesFound: Array.from(modulesSet),
        terms,
        enumerationLists,
      };

      onDeckCreated(newDeck);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to process document.";
      setErrorMsg(message);
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Primary PDF & Module Extraction Studio */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8">
          <div className="space-y-2 mb-6">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Document Indexing · Modules 3 to 5
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
              Extract every name, event, definition, and list from your PDF
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Upload your course PDF (any size up to 200 MB) or paste module text. Every human name, historical or procedural event, defined term, and enumerated list item in Modules 3–5 is indexed into one universal study directory and five recall drills.
            </p>
          </div>

          {/* Input source toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setInputMode("pdf");
                setErrorMsg(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                inputMode === "pdf"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Upload PDF File
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMode("text");
                setErrorMsg(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                inputMode === "text"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Paste Module Text
            </button>
          </div>

          <form onSubmit={handleExtract} className="space-y-6">
            {inputMode === "pdf" ? (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={(e) => handleFilePicked(e.target.files?.[0] || null)}
                />
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFilePicked(e.dataTransfer.files?.[0] || null);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`cursor-pointer border border-dashed rounded-xl p-6 sm:p-8 text-center transition-colors ${
                    isDragging
                      ? "border-blue-600 bg-blue-50/60 dark:border-blue-500 dark:bg-blue-950/40"
                      : selectedFile
                      ? "border-emerald-500 bg-emerald-50/40 dark:border-emerald-600 dark:bg-emerald-950/30"
                      : "border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                  }`}
                >
                  <div className="mx-auto w-11 h-11 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-3 text-slate-700 dark:text-slate-200">
                    {selectedFile ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <FileUp className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                    )}
                  </div>
                  {selectedFile ? (
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 break-all">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Click to replace PDF
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        Drop your PDF here, or tap to browse
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Supports text and scanned PDFs up to 200 MB
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="raw-module-text"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Paste contents from Modules 3 to 5
                </label>
                <textarea
                  id="raw-module-text"
                  rows={7}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Paste headings, definitions, historical names, events, and bulleted/numbered lists from Modules 3, 4, and 5..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>
            )}

            {/* Module Scope Selector */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label
                  htmlFor="module-range"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Target Module Scope
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["Modules 3 to 5", "All Modules", "Module 3", "Module 4", "Module 5"].map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setModuleRange(preset)}
                        className={`px-2.5 py-1 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          moduleRange === preset
                            ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300 font-medium"
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
                        }`}
                      >
                        {preset}
                      </button>
                    )
                  )}
                </div>
              </div>
              <input
                id="module-range"
                type="text"
                value={moduleRange}
                onChange={(e) => setModuleRange(e.target.value)}
                placeholder="Modules 3 to 5"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 dark:border-red-800/80 bg-red-50 dark:bg-red-950/50 px-4 py-3 text-xs text-red-800 dark:text-red-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="button"
                onClick={onLoadSampleDeck}
                className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Open FPE 101 Modules 3–5 Deck
              </button>

              <button
                type="submit"
                disabled={isExtracting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                {isExtracting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{progressLabel}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Extract Terms &amp; Build Quizzes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Right: Saved Study Decks & What Gets Extracted */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              What gets indexed automatically
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <span className="font-medium text-slate-900 dark:text-slate-100">Human Names</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                  Scholars, authors, leaders &amp; roles
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <span className="font-medium text-slate-900 dark:text-slate-100">Events</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                  Milestones, treaties, dates &amp; impact
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <span className="font-medium text-slate-900 dark:text-slate-100">Defined Terms</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                  Every concept given meaning in text
                </span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <span className="font-medium text-slate-900 dark:text-slate-100">List &amp; Bullet Texts</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 text-right">
                  Grouped by lesson + enumeration drills
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Saved Study Decks
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {decks.length} {decks.length === 1 ? "deck" : "decks"}
              </span>
            </div>

            {decks.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg px-4">
                <BookOpen className="w-5 h-5 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No decks saved yet. Upload your PDF on the left or load the sample deck to explore the quiz engine.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {decks.map((deck) => {
                  const isActive = deck.id === activeDeckId;
                  const mastered = deck.terms.filter(
                    (t) => t.mastery === "mastered"
                  ).length;

                  return (
                    <li key={deck.id} className="py-3 first:pt-1 last:pb-1">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectDeck(deck.id)}
                          className="text-left flex-1 group"
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span
                              className={`text-sm font-medium transition-colors ${
                                isActive
                                  ? "text-blue-700 dark:text-blue-400"
                                  : "text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400"
                              }`}
                            >
                              {deck.deckTitle}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 pl-6 font-mono tabular-nums">
                            {deck.terms.length} terms · {deck.enumerationLists.length} lists ·{" "}
                            {mastered}/{deck.terms.length} mastered
                            {deck.isSample ? " · Sample" : ""}
                          </p>
                        </button>

                        {confirmDeleteId === deck.id ? (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteDeck(deck.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-1 text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 rounded hover:bg-red-100 dark:hover:bg-red-900/60 whitespace-nowrap shrink-0"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(deck.id)}
                            aria-label={`Remove ${deck.deckTitle}`}
                            className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

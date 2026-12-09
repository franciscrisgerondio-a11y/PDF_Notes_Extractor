import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export interface PdfTextExtractionResult {
  text: string;
  numPages: number;
  charsPerPage: number;
}

export async function extractTextFromPdfClient(
  file: File,
  onProgress?: (currentPage: number, totalPages: number) => void
): Promise<PdfTextExtractionResult> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;
  const numPages = pdf.numPages;
  const pageTexts: string[] = [];
  let totalChars = 0;

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    onProgress?.(pageNum, numPages);
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    let lastY: number | null = null;
    const lines: string[] = [];
    let currentLine = "";

    for (const item of content.items) {
      if (!("str" in item)) continue;
      const textItem = item as { str: string; transform?: number[]; hasEOL?: boolean };
      const str = textItem.str;
      const y = Array.isArray(textItem.transform) ? textItem.transform[5] : null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentLine = str;
      } else {
        currentLine += (currentLine && str && !currentLine.endsWith(" ") && !str.startsWith(" ") ? " " : "") + str;
      }

      if (textItem.hasEOL) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentLine = "";
        lastY = null;
      } else if (y !== null) {
        lastY = y;
      }
    }

    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }

    const joined = lines.join("\n").trim();
    if (joined) {
      totalChars += joined.length;
      pageTexts.push(`[Page ${pageNum}]\n${joined}`);
    }
  }

  return {
    text: pageTexts.join("\n\n"),
    numPages,
    charsPerPage: numPages > 0 ? totalChars / numPages : 0,
  };
}

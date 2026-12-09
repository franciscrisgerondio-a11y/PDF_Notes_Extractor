import type { StudyDeck, TermCategory } from "../types/study";
import { getListLessonMeta, getTermLessonMeta } from "./lessons";

export const CATEGORY_LABELS: Record<TermCategory, string> = {
  person: "Human Name",
  event: "Event",
  term: "Defined Term",
  list_item: "List Item",
};

export function exportDeckAsCsv(deck: StudyDeck): void {
  const headers = [
    "Module",
    "Lesson",
    "Category",
    "Term / Name / Event",
    "Definition / Meaning",
    "List Group",
    "Clue",
    "Mastery",
  ];

  const escape = (val: string) => `"${(val || "").replace(/"/g, '""')}"`;

  const rows = deck.terms.map((t) =>
    [
      t.module,
      getTermLessonMeta(t).lessonTitle,
      CATEGORY_LABELS[t.category] || t.category,
      t.term,
      t.definition,
      t.listGroup || "",
      t.clue,
      t.mastery,
    ]
      .map(escape)
      .join(",")
  );

  const csv = [headers.map(escape).join(","), ...rows].join("\n");
  triggerDownload(
    csv,
    `${slugify(deck.deckTitle)}-universal-terms.csv`,
    "text/csv;charset=utf-8;"
  );
}

export function exportDeckAsMarkdown(deck: StudyDeck): void {
  const lines: string[] = [
    `# ${deck.deckTitle}`,
    `Scope: ${deck.scopeSummary}`,
    `Total Terms: ${deck.terms.length} | Enumeration Lists: ${deck.enumerationLists.length}`,
    "",
    "## Universal Terms Directory",
    "",
  ];

  for (const t of deck.terms) {
    const lessonPart = getTermLessonMeta(t).lessonTitle;
    const groupPart = t.listGroup ? ` (List: ${t.listGroup})` : "";
    lines.push(
      `- **${t.term}** [${t.module} · ${lessonPart} · ${CATEGORY_LABELS[t.category]}${groupPart}]: ${t.definition}`
    );
  }

  if (deck.enumerationLists.length > 0) {
    lines.push("", "## Enumeration Lists", "");
    for (const list of deck.enumerationLists) {
      const lessonPart = getListLessonMeta(list).lessonTitle;
      lines.push(`### ${list.title} (${list.module} · ${lessonPart})`);
      if (list.context) lines.push(`${list.context}`);
      list.items.forEach((item, idx) => {
        lines.push(`${list.ordered ? `${idx + 1}.` : "-"} ${item}`);
      });
      lines.push("");
    }
  }

  triggerDownload(
    lines.join("\n"),
    `${slugify(deck.deckTitle)}-study-sheet.md`,
    "text/markdown;charset=utf-8;"
  );
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "study-deck"
  );
}

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

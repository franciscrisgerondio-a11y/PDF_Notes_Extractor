import type { EnumerationList, StudyTerm } from "../types/study";

const FPE101_LESSON_TITLES: Record<string, Record<number, string>> = {
  "Module 3": {
    1: "Lesson 1: Concept of Conflict",
    2: "Lesson 2: Conflict vs. Violence",
    3: "Lesson 3: Levels of Conflict",
    4: "Lesson 4: Causes of Conflict",
    5: "Lesson 5: ABC of Conflict",
    6: "Lesson 6: Conflict Tree Analysis",
    7: "Lesson 7: Navigating the Sea of Mindanao Conflict to Find Peace",
    8: "Lesson 8: Dimensions of Violence",
    9: "Lesson 9: Violent Extremism",
  },
  "Module 4": {
    1: "Lesson 1: Responses to Conflict",
    2: "Lesson 2: Effective Communication",
    3: "Lesson 3: Active Listening Skills",
    4: "Lesson 4: Conventional Methods of Resolving Conflict",
    5: "Lesson 5: Indigenous Methods of Resolving Conflict",
  },
  "Module 5": {
    1: "Lesson 1: Conflict Transformation as a Concept",
    2: "Lesson 2: Healing & Reconciliation",
    3: "Lesson 3: Humility, Closure & Conclusion",
  },
};

export interface LessonMeta {
  /** Unique key combining module and normalized lesson label */
  key: string;
  module: string;
  /** Short lesson label, e.g., "Lesson 1: Concept of Conflict" or "General" */
  lessonTitle: string;
  /** Combined label, e.g., "Module 3 · Lesson 1: Concept of Conflict" */
  fullLabel: string;
  moduleOrder: number;
  lessonOrder: number;
}

function parseModuleOrder(moduleName: string): number {
  const m = moduleName.match(/(\d+)/);
  return m ? Number(m[1]) : 999;
}

function cleanSnippetTitle(raw: string): string {
  return raw.replace(/\s*\(p+[^)]*\)\s*/gi, "").trim();
}

export function resolveLessonMeta(
  moduleName: string,
  explicitLesson?: string,
  sourceHint?: string
): LessonMeta {
  const mod = (moduleName || "General").trim();
  const modOrder = parseModuleOrder(mod);
  const raw = (explicitLesson || "").trim();
  const hint = (sourceHint || "").trim();

  // 1. If explicit lesson is provided, normalize it
  if (raw) {
    const lessonNumMatch = raw.match(/(?:Lesson|Unit|Topic|Chapter)\s+(\d+)/i);
    const num = lessonNumMatch ? Number(lessonNumMatch[1]) : 900;
    const known = FPE101_LESSON_TITLES[mod]?.[num];
    const lessonTitle =
      known && !raw.includes(":") ? known : cleanSnippetTitle(raw);
    return {
      key: `${mod}::${lessonTitle}`,
      module: mod,
      lessonTitle,
      fullLabel: `${mod} · ${lessonTitle}`,
      moduleOrder: modOrder,
      lessonOrder: num,
    };
  }

  // 2. Try extracting "Lesson N" or "Lessons N & M" from sourceExcerpt / context
  const lessonMatch = hint.match(/\bLessons?\s+(\d+)(?:\s*[:\-–]\s*([^()\n;]+))?/i);
  if (lessonMatch) {
    const num = Number(lessonMatch[1]);
    const known = FPE101_LESSON_TITLES[mod]?.[num];
    const extraTitle = lessonMatch[2]?.trim();
    const lessonTitle =
      known || (extraTitle ? `Lesson ${num}: ${cleanSnippetTitle(extraTitle)}` : `Lesson ${num}`);
    return {
      key: `${mod}::${lessonTitle}`,
      module: mod,
      lessonTitle,
      fullLabel: `${mod} · ${lessonTitle}`,
      moduleOrder: modOrder,
      lessonOrder: num,
    };
  }

  // 3. Special case for FPE 101 Conclusion excerpt
  if (/^Conclusion\b/i.test(hint) && mod === "Module 5") {
    const lessonTitle = FPE101_LESSON_TITLES["Module 5"][3];
    return {
      key: `${mod}::${lessonTitle}`,
      module: mod,
      lessonTitle,
      fullLabel: `${mod} · ${lessonTitle}`,
      moduleOrder: modOrder,
      lessonOrder: 3,
    };
  }

  // 4. Match "Section X.Y: ..." or "Chapter X: ..." or "Topic X: ..."
  const sectionMatch = hint.match(/\b(Section|Chapter|Unit|Topic)\s+([\d.]+(?:\s*[:\-–]\s*[^()\n;]+)?)/i);
  if (sectionMatch) {
    const kind = sectionMatch[1];
    const rest = cleanSnippetTitle(sectionMatch[2]);
    const numMatch = rest.match(/(\d+(?:\.\d+)?)/);
    const num = numMatch ? parseFloat(numMatch[1]) : 500;
    const lessonTitle = `${kind} ${rest}`;
    return {
      key: `${mod}::${lessonTitle}`,
      module: mod,
      lessonTitle,
      fullLabel: `${mod} · ${lessonTitle}`,
      moduleOrder: modOrder,
      lessonOrder: num,
    };
  }

  // 5. Fallback for module-wide / cross-module references
  const lessonTitle = "General & Overview";
  return {
    key: `${mod}::${lessonTitle}`,
    module: mod,
    lessonTitle,
    fullLabel: `${mod} · ${lessonTitle}`,
    moduleOrder: modOrder,
    lessonOrder: 999,
  };
}

export function getTermLessonMeta(term: StudyTerm): LessonMeta {
  return resolveLessonMeta(term.module, term.lesson, term.sourceExcerpt);
}

export function getListLessonMeta(list: EnumerationList): LessonMeta {
  return resolveLessonMeta(list.module, list.lesson, list.context);
}

export interface LessonGroup<T> {
  meta: LessonMeta;
  items: T[];
}

export function groupByLesson<T>(
  items: T[],
  getMeta: (item: T) => LessonMeta
): LessonGroup<T>[] {
  const map = new Map<string, LessonGroup<T>>();

  for (const item of items) {
    const meta = getMeta(item);
    const existing = map.get(meta.key);
    if (existing) {
      existing.items.push(item);
    } else {
      map.set(meta.key, { meta, items: [item] });
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (a.meta.moduleOrder !== b.meta.moduleOrder) {
      return a.meta.moduleOrder - b.meta.moduleOrder;
    }
    if (a.meta.module !== b.meta.module) {
      return a.meta.module.localeCompare(b.meta.module);
    }
    if (a.meta.lessonOrder !== b.meta.lessonOrder) {
      return a.meta.lessonOrder - b.meta.lessonOrder;
    }
    return a.meta.lessonTitle.localeCompare(b.meta.lessonTitle);
  });
}

export function collectLessonOptions(
  terms: StudyTerm[],
  lists: EnumerationList[],
  moduleFilter: string
): LessonMeta[] {
  const map = new Map<string, LessonMeta>();
  for (const t of terms) {
    if (moduleFilter !== "all" && t.module !== moduleFilter) continue;
    const meta = getTermLessonMeta(t);
    if (!map.has(meta.key)) map.set(meta.key, meta);
  }
  for (const l of lists) {
    if (moduleFilter !== "all" && l.module !== moduleFilter) continue;
    const meta = getListLessonMeta(l);
    if (!map.has(meta.key)) map.set(meta.key, meta);
  }

  return Array.from(map.values()).sort((a, b) => {
    if (a.moduleOrder !== b.moduleOrder) return a.moduleOrder - b.moduleOrder;
    if (a.module !== b.module) return a.module.localeCompare(b.module);
    if (a.lessonOrder !== b.lessonOrder) return a.lessonOrder - b.lessonOrder;
    return a.lessonTitle.localeCompare(b.lessonTitle);
  });
}

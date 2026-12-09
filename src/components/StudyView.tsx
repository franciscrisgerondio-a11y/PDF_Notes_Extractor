import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  ListChecks,
  Play,
  RotateCcw,
  Star,
} from "lucide-react";
import type {
  EnumerationList,
  MasteryLevel,
  StudyDeck,
  StudyTerm,
} from "../types/study";
import { CATEGORY_LABELS } from "../utils/export";
import {
  collectLessonOptions,
  getListLessonMeta,
  getTermLessonMeta,
  type LessonMeta,
} from "../utils/lessons";

interface StudyViewProps {
  deck: StudyDeck;
  onToggleStar: (termId: string) => void;
  onRecordTermResult: (
    termId: string,
    correct: boolean,
    forceMastery?: MasteryLevel
  ) => void;
  onRecordListResult: (listId: string, fullScore: boolean) => void;
  onQuizLesson: (lessonKey: string, moduleFilter: string) => void;
  onDrillList: (listId: string) => void;
  onNavigateUniversal: () => void;
}

type StudyScopeFilter =
  | "guided"
  | "everything"
  | "terms_only"
  | "lists_only"
  | "person"
  | "event"
  | "term"
  | "list_item";

type StudyStepItem =
  | { kind: "term"; id: string; term: StudyTerm; lesson: LessonMeta }
  | { kind: "list"; id: string; list: EnumerationList; lesson: LessonMeta };

const MASTERY_LABELS: Record<MasteryLevel, string> = {
  unstudied: "Unstudied",
  learning: "Still learning",
  mastered: "Mastered",
};

export const StudyView: React.FC<StudyViewProps> = ({
  deck,
  onToggleStar,
  onRecordTermResult,
  onRecordListResult,
  onQuizLesson,
  onDrillList,
  onNavigateUniversal,
}) => {
  const allLessons = useMemo(
    () => collectLessonOptions(deck.terms, deck.enumerationLists, "all"),
    [deck.terms, deck.enumerationLists]
  );

  const [selectedLessonKey, setSelectedLessonKey] = useState<string>(
    () => allLessons[0]?.key || "all"
  );
  const [scopeFilter, setScopeFilter] = useState<StudyScopeFilter>("guided");
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [selfTestMode, setSelfTestMode] = useState(false);

  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const [revealedListCount, setRevealedListCount] = useState<number>(Infinity);
  const [lessonFinished, setLessonFinished] = useState(false);
  const [showStepOutline, setShowStepOutline] = useState(false);
  const [mobileRoadmapOpen, setMobileRoadmapOpen] = useState(false);

  // Keep selectedLessonKey valid when deck changes
  useEffect(() => {
    setSelectedLessonKey(allLessons[0]?.key || "all");
    setStepIndex(0);
    setLessonFinished(false);
  }, [deck.id, allLessons]);

  // Fast lookup from item text/alias -> StudyTerm for rich list explanations
  const termLookup = useMemo(() => {
    const map = new Map<string, StudyTerm>();
    for (const t of deck.terms) {
      const key = t.term.toLowerCase();
      if (!map.has(key)) map.set(key, t);
      t.aliases?.forEach((a) => {
        const aliasKey = a.toLowerCase();
        if (!map.has(aliasKey)) map.set(aliasKey, t);
      });
    }
    return map;
  }, [deck.terms]);

  // Group all lessons by module for the left roadmap
  const lessonsByModule = useMemo(() => {
    const groups: { module: string; lessons: LessonMeta[] }[] = [];
    const indexByMod = new Map<string, number>();

    for (const lesson of allLessons) {
      const existingIdx = indexByMod.get(lesson.module);
      if (existingIdx !== undefined) {
        groups[existingIdx].lessons.push(lesson);
      } else {
        indexByMod.set(lesson.module, groups.length);
        groups.push({ module: lesson.module, lessons: [lesson] });
      }
    }
    return groups;
  }, [allLessons]);

  // Compute progress counts per lesson for roadmap
  const lessonProgressMap = useMemo(() => {
    const map = new Map<string, { total: number; mastered: number }>();

    const bump = (key: string, isMastered: boolean) => {
      const prev = map.get(key) || { total: 0, mastered: 0 };
      map.set(key, {
        total: prev.total + 1,
        mastered: prev.mastered + (isMastered ? 1 : 0),
      });
    };

    const listTitlesByLesson = new Map<string, Set<string>>();
    for (const l of deck.enumerationLists) {
      const meta = getListLessonMeta(l);
      if (!listTitlesByLesson.has(meta.key)) {
        listTitlesByLesson.set(meta.key, new Set());
      }
      listTitlesByLesson.get(meta.key)!.add(l.title.toLowerCase());
      bump(meta.key, l.mastery === "mastered");
    }

    for (const t of deck.terms) {
      const meta = getTermLessonMeta(t);
      if (t.category === "list_item" && t.listGroup) {
        const covered = listTitlesByLesson
          .get(meta.key)
          ?.has(t.listGroup.toLowerCase());
        if (covered) continue;
      }
      bump(meta.key, t.mastery === "mastered");
    }

    return map;
  }, [deck.terms, deck.enumerationLists]);

  // Build ordered step list for the active lesson (or entire deck if "all")
  const steps: StudyStepItem[] = useMemo(() => {
    const targetLessons =
      selectedLessonKey === "all"
        ? allLessons
        : allLessons.filter((l) => l.key === selectedLessonKey);

    const result: StudyStepItem[] = [];

    for (const lessonMeta of targetLessons) {
      const lessonLists = deck.enumerationLists.filter(
        (l) => getListLessonMeta(l).key === lessonMeta.key
      );
      const lessonListTitles = new Set(
        lessonLists.map((l) => l.title.toLowerCase())
      );

      const lessonTerms = deck.terms.filter(
        (t) => getTermLessonMeta(t).key === lessonMeta.key
      );

      const includeTerms =
        scopeFilter !== "lists_only"
          ? lessonTerms.filter((t) => {
              if (unmasteredOnly && t.mastery === "mastered") return false;
              if (
                scopeFilter === "person" ||
                scopeFilter === "event" ||
                scopeFilter === "term" ||
                scopeFilter === "list_item"
              ) {
                return t.category === scopeFilter;
              }
              if (scopeFilter === "guided") {
                if (t.category === "list_item" && t.listGroup) {
                  return !lessonListTitles.has(t.listGroup.toLowerCase());
                }
                return true;
              }
              return true;
            })
          : [];

      const includeLists =
        scopeFilter === "guided" ||
        scopeFilter === "everything" ||
        scopeFilter === "lists_only"
          ? lessonLists.filter((l) =>
              unmasteredOnly ? l.mastery !== "mastered" : true
            )
          : [];

      // Keep core concepts/people/events first, then enumeration lists, then standalone list items
      const coreTerms = includeTerms.filter((t) => t.category !== "list_item");
      const extraListItems = includeTerms.filter(
        (t) => t.category === "list_item"
      );

      for (const t of coreTerms) {
        result.push({ kind: "term", id: `term:${t.id}`, term: t, lesson: lessonMeta });
      }
      for (const l of includeLists) {
        result.push({ kind: "list", id: `list:${l.id}`, list: l, lesson: lessonMeta });
      }
      for (const t of extraListItems) {
        result.push({ kind: "term", id: `term:${t.id}`, term: t, lesson: lessonMeta });
      }
    }

    return result;
  }, [
    allLessons,
    selectedLessonKey,
    deck.terms,
    deck.enumerationLists,
    scopeFilter,
    unmasteredOnly,
  ]);

  const currentLessonIndex = useMemo(
    () =>
      selectedLessonKey === "all"
        ? -1
        : allLessons.findIndex((l) => l.key === selectedLessonKey),
    [allLessons, selectedLessonKey]
  );

  const currentLessonMeta: LessonMeta | null =
    currentLessonIndex >= 0 ? allLessons[currentLessonIndex] : null;
  const prevLesson: LessonMeta | null =
    currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
  const nextLesson: LessonMeta | null =
    currentLessonIndex >= 0
      ? currentLessonIndex + 1 < allLessons.length
        ? allLessons[currentLessonIndex + 1]
        : null
      : allLessons[0] || null;

  const safeStepIndex = Math.min(stepIndex, Math.max(steps.length - 1, 0));
  const currentStep: StudyStepItem | undefined = steps[safeStepIndex];

  // Reset per-step reveal state when changing step or self-test mode
  useEffect(() => {
    if (selfTestMode) {
      setRevealed(false);
      setRevealedListCount(0);
    } else {
      setRevealed(true);
      setRevealedListCount(Infinity);
    }
  }, [safeStepIndex, selectedLessonKey, selfTestMode]);

  const selectLesson = (lessonKey: string) => {
    setSelectedLessonKey(lessonKey);
    setStepIndex(0);
    setLessonFinished(false);
    setShowStepOutline(false);
    setMobileRoadmapOpen(false);
  };

  const handlePrevStep = () => {
    if (lessonFinished) {
      setLessonFinished(false);
      setStepIndex(Math.max(steps.length - 1, 0));
      return;
    }
    if (safeStepIndex > 0) {
      setStepIndex(safeStepIndex - 1);
    } else if (prevLesson) {
      selectLesson(prevLesson.key);
    }
  };

  const handleNextStep = () => {
    if (safeStepIndex + 1 < steps.length) {
      setStepIndex(safeStepIndex + 1);
    } else {
      setLessonFinished(true);
    }
  };

  // Keyboard shortcuts for step-by-step study
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.tagName === "BUTTON" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (!lessonFinished && steps.length > 0) handleNextStep();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevStep();
      } else if (e.key === " " || e.key.toLowerCase() === "r") {
        if (!lessonFinished && currentStep) {
          e.preventDefault();
          if (currentStep.kind === "term") {
            setRevealed((prev) => !prev);
          } else {
            setRevealedListCount((prev) =>
              prev >= currentStep.list.items.length
                ? 0
                : Math.min(prev + 1, currentStep.list.items.length)
            );
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const masteredInCurrentSteps = useMemo(
    () =>
      steps.filter((s) =>
        s.kind === "term"
          ? s.term.mastery === "mastered"
          : s.list.mastery === "mastered"
      ).length,
    [steps]
  );

  const progressPct =
    steps.length > 0
      ? Math.round(
          ((lessonFinished ? steps.length : safeStepIndex + 1) / steps.length) *
            100
        )
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Step-by-Step Study · {deck.deckTitle}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            {currentLessonMeta ? currentLessonMeta.lessonTitle : "Complete Study Guide"}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            <span>
              {currentLessonMeta
                ? `${currentLessonMeta.module} · Lesson ${currentLessonIndex + 1} of ${allLessons.length}`
                : `${allLessons.length} lessons`}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{steps.length} study steps</span>
            <span aria-hidden="true"> · </span>
            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
              {masteredInCurrentSteps}/{steps.length} mastered
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Select lesson to study"
            value={selectedLessonKey}
            onChange={(e) => selectLesson(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[240px] truncate focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="all">All Lessons ({allLessons.length})</option>
            {allLessons.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.fullLabel}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter study content type"
            value={scopeFilter}
            onChange={(e) => {
              setScopeFilter(e.target.value as StudyScopeFilter);
              setStepIndex(0);
              setLessonFinished(false);
            }}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="guided">Guided (Terms + Lists)</option>
            <option value="everything">Everything (Incl. List Items)</option>
            <option value="terms_only">All Terms Only</option>
            <option value="lists_only">Enumeration Lists Only</option>
            <option value="person">Human Names</option>
            <option value="event">Events</option>
            <option value="term">Defined Terms</option>
            <option value="list_item">List Items</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setUnmasteredOnly((prev) => !prev);
              setStepIndex(0);
              setLessonFinished(false);
            }}
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              unmasteredOnly
                ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            Unmastered Only
          </button>

          <button
            type="button"
            onClick={() => setSelfTestMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              selfTestMode
                ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            {selfTestMode ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            <span>{selfTestMode ? "Self-Test: On" : "Self-Test: Off"}</span>
          </button>
        </div>
      </div>

      {/* Two-Zone Workspace: Left Lesson Roadmap + Right Step-by-Step Stage */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Sidebar: Lesson Roadmap */}
        <aside className="w-full lg:w-72 shrink-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 gap-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Lesson Roadmap
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => selectLesson("all")}
                className={`text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedLessonKey === "all"
                    ? "text-blue-700 dark:text-blue-400"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                All ({allLessons.length})
              </button>
              <button
                type="button"
                onClick={() => setMobileRoadmapOpen((prev) => !prev)}
                className="lg:hidden text-xs font-medium text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0"
              >
                {mobileRoadmapOpen ? "Hide" : "Browse"}
              </button>
            </div>
          </div>

          <div className={`space-y-4 ${mobileRoadmapOpen ? "block" : "hidden lg:block"}`}>
            {lessonsByModule.map((modGroup) => (
              <div key={modGroup.module} className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2">
                  {modGroup.module}
                </p>
                <div className="space-y-1">
                  {modGroup.lessons.map((lesson) => {
                    const isActive = selectedLessonKey === lesson.key;
                    const prog = lessonProgressMap.get(lesson.key) || {
                      total: 0,
                      mastered: 0,
                    };
                    const allDone =
                      prog.total > 0 && prog.mastered === prog.total;

                    return (
                      <button
                        key={lesson.key}
                        type="button"
                        onClick={() => selectLesson(lesson.key)}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border text-xs transition-colors flex items-center justify-between gap-2 ${
                          isActive
                            ? "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-100 font-medium"
                            : "border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <span className="truncate">{lesson.lessonTitle}</span>
                        <span
                          className={`font-mono tabular-nums shrink-0 ${
                            allDone
                              ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                              : "text-slate-400 dark:text-slate-500"
                          }`}
                        >
                          {prog.mastered}/{prog.total}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Stage: Step-by-Step Card */}
        <div className="flex-1 min-w-0 w-full space-y-5">
          {/* Progress Bar */}
          {steps.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                <span>
                  {lessonFinished
                    ? `Completed ${steps.length} of ${steps.length} steps`
                    : `Step ${safeStepIndex + 1} of ${steps.length}`}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full w-full origin-left bg-blue-600 dark:bg-blue-500 transition-transform duration-200"
                  style={{ transform: `scaleX(${progressPct / 100})` }}
                />
              </div>
            </div>
          )}

          {steps.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                No study items match this lesson and filter.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try switching the content filter back to &ldquo;Guided (Terms + Lists)&rdquo; or clearing &ldquo;Unmastered Only&rdquo;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setScopeFilter("guided");
                    setUnmasteredOnly(false);
                  }}
                  className="px-4 py-2 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
                >
                  Reset Study Filters
                </button>
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => selectLesson(nextLesson.key)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>Next Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : lessonFinished ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 text-center space-y-5">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {currentLessonMeta ? currentLessonMeta.fullLabel : "All Lessons Studied"}
                </p>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {currentLessonMeta ? "Lesson Study Complete" : "Study Guide Complete"}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                  Reviewed {steps.length} steps · {masteredInCurrentSteps}/{steps.length} marked mastered
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => selectLesson(prevLesson.key)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Lesson</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onNavigateUniversal}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Directory</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setStepIndex(0);
                    setLessonFinished(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Study Again</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onQuizLesson(
                      selectedLessonKey,
                      currentLessonMeta ? currentLessonMeta.module : "all"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {selectedLessonKey === "all"
                      ? "Quiz All Lessons"
                      : "Quiz This Lesson"}
                  </span>
                </button>

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => selectLesson(nextLesson.key)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 max-w-xs truncate"
                  >
                    <span className="truncate">Next Lesson: {nextLesson.lessonTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          ) : currentStep?.kind === "term" ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              {/* Step Metadata Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                  <span>{currentStep.lesson.module}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStep.lesson.lessonTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CATEGORY_LABELS[currentStep.term.category]}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`font-medium ${
                      currentStep.term.mastery === "mastered"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : currentStep.term.mastery === "learning"
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {MASTERY_LABELS[currentStep.term.mastery]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleStar(currentStep.term.id)}
                    aria-label={
                      currentStep.term.starred ? "Unstar item" : "Star item"
                    }
                    className="p-1 rounded text-slate-400 dark:text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        currentStep.term.starred
                          ? "fill-amber-500 text-amber-500"
                          : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Primary Term Title */}
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 text-balance">
                  {currentStep.term.term}
                </h2>
                {currentStep.term.listGroup && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Part of list: <span className="font-medium text-slate-700 dark:text-slate-300">{currentStep.term.listGroup}</span>
                  </p>
                )}
                {currentStep.term.aliases && currentStep.term.aliases.length > 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Also cited as: {currentStep.term.aliases.join(", ")}
                  </p>
                )}
              </div>

              {/* Definition & Memory Clue (Revealable in Self-Test Mode) */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
                {!revealed ? (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6 text-center space-y-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Try recalling the meaning, significance, or role before revealing.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Reveal Explanation</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Meaning &amp; Context
                      </p>
                      <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed max-w-prose">
                        {currentStep.term.definition}
                      </p>
                    </div>

                    {currentStep.term.clue &&
                      currentStep.term.clue.trim() !==
                        currentStep.term.definition.trim() && (
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-4 py-3 space-y-1">
                          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                            Quick Recall Cue
                          </p>
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {currentStep.term.clue}
                          </p>
                        </div>
                      )}

                    {currentStep.term.sourceExcerpt && (
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                        Source: {currentStep.term.sourceExcerpt}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Card Footer: Mastery Self-Marking + Step Forward/Back */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRecordTermResult(currentStep.term.id, false, "learning")
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      currentStep.term.mastery === "learning"
                        ? "border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    Needs Review
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onRecordTermResult(currentStep.term.id, true, "mastered")
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      currentStep.term.mastery === "mastered"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {currentStep.term.mastery === "mastered"
                        ? "Mastered"
                        : "Mark Mastered"}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={safeStepIndex === 0 && !prevLesson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>
                      {safeStepIndex === 0 && prevLesson
                        ? "Previous Lesson"
                        : "Previous Step"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>
                      {safeStepIndex + 1 >= steps.length
                        ? "Finish Lesson"
                        : "Next Step"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : currentStep?.kind === "list" ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              {/* List Step Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                  <ListChecks className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                  <span>{currentStep.lesson.module}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStep.lesson.lessonTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>Enumeration List ({currentStep.list.items.length} items)</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {currentStep.list.ordered ? "Sequential order" : "Any order"}
                  </span>
                </div>

                <span
                  className={`font-medium ${
                    currentStep.list.mastery === "mastered"
                      ? "text-emerald-700 dark:text-emerald-400"
                      : currentStep.list.mastery === "learning"
                      ? "text-amber-700 dark:text-amber-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {MASTERY_LABELS[currentStep.list.mastery]}
                </span>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 text-balance">
                    {currentStep.list.title}
                  </h2>
                  {currentStep.list.context && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                      {currentStep.list.context}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onDrillList(currentStep.list.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
                >
                  <Play className="w-3 h-3" />
                  <span>Drill This List</span>
                </button>
              </div>

              {/* Interactive Item-by-Item Step Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  Showing {Math.min(revealedListCount, currentStep.list.items.length)} of{" "}
                  {currentStep.list.items.length} items
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {revealedListCount < currentStep.list.items.length && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedListCount((prev) =>
                          Math.min(prev + 1, currentStep.list.items.length)
                        )
                      }
                      className="px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
                    >
                      Reveal Next Item
                    </button>
                  )}
                  {revealedListCount < currentStep.list.items.length ? (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedListCount(currentStep.list.items.length)
                      }
                      className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      Show All
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedListCount(0)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      Hide All to Test
                    </button>
                  )}
                </div>
              </div>

              {/* List Items with Rich Explanations */}
              <ol className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-b border-slate-100 dark:border-slate-800">
                {currentStep.list.items.map((itemText, idx) => {
                  const isVisible = idx < revealedListCount;
                  const matched =
                    termLookup.get(itemText.toLowerCase()) ||
                    termLookup.get(
                      itemText.replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase()
                    );

                  return (
                    <li
                      key={`${currentStep.list.id}-step-${idx}`}
                      className="py-3.5 flex items-baseline gap-3.5"
                    >
                      <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500 w-6 shrink-0">
                        {currentStep.list.ordered ? `${idx + 1}.` : "•"}
                      </span>
                      <div className="flex-1 min-w-0 space-y-1">
                        {isVisible ? (
                          <>
                            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                              {itemText}
                            </p>
                            {matched &&
                              matched.definition.toLowerCase() !==
                                itemText.toLowerCase() && (
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {matched.definition}
                                </p>
                              )}
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setRevealedListCount(idx + 1)}
                            className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 hover:text-blue-700 dark:hover:text-blue-400 font-mono"
                          >
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                              Hidden item {idx + 1} — click to reveal
                            </span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Card Footer: List Mastery + Step Forward/Back */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRecordListResult(currentStep.list.id, false)
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      currentStep.list.mastery === "learning"
                        ? "border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    Needs Review
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onRecordListResult(currentStep.list.id, true)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      currentStep.list.mastery === "mastered"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {currentStep.list.mastery === "mastered"
                        ? "Mastered"
                        : "Mark Mastered"}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={safeStepIndex === 0 && !prevLesson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>
                      {safeStepIndex === 0 && prevLesson
                        ? "Previous Lesson"
                        : "Previous Step"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>
                      {safeStepIndex + 1 >= steps.length
                        ? "Finish Lesson"
                        : "Next Step"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* Collapsible Step Outline for Jumping Directly Within Lesson */}
          {steps.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setShowStepOutline((prev) => !prev)}
                aria-expanded={showStepOutline}
                className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span className="flex items-center gap-2">
                  {showStepOutline ? (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                  <span>
                    Steps in {currentLessonMeta ? currentLessonMeta.lessonTitle : "Study Queue"} ({steps.length})
                  </span>
                </span>
                <span className="text-slate-400 dark:text-slate-500 font-mono">
                  Use ← / → keys to step
                </span>
              </button>

              {showStepOutline && (
                <div className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {steps.map((s, idx) => {
                    const isCurrent = !lessonFinished && idx === safeStepIndex;
                    const mastery =
                      s.kind === "term" ? s.term.mastery : s.list.mastery;
                    const label =
                      s.kind === "term" ? s.term.term : `${s.list.title} (List)`;

                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setStepIndex(idx);
                          setLessonFinished(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between gap-3 transition-colors ${
                          isCurrent
                            ? "bg-blue-50/80 dark:bg-blue-950/50 text-blue-900 dark:text-blue-100 font-semibold"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500 w-6 shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate">{label}</span>
                        </div>
                        <span
                          className={`shrink-0 font-medium ${
                            mastery === "mastered"
                              ? "text-emerald-700 dark:text-emerald-400"
                              : mastery === "learning"
                              ? "text-amber-700 dark:text-amber-400"
                              : "text-slate-400 dark:text-slate-500"
                          }`}
                        >
                          {MASTERY_LABELS[mastery]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Persistent Bottom Lesson Navigation Bar */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onNavigateUniversal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              {prevLesson && (
                <button
                  type="button"
                  onClick={() => selectLesson(prevLesson.key)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 max-w-xs truncate"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    Previous: {prevLesson.lessonTitle}
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onQuizLesson(
                    selectedLessonKey,
                    currentLessonMeta ? currentLessonMeta.module : "all"
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                <span>
                  {selectedLessonKey === "all"
                    ? "Quiz All Lessons"
                    : "Quiz This Lesson"}
                </span>
              </button>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => selectLesson(nextLesson.key)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 max-w-xs truncate"
                >
                  <span className="truncate">
                    Next Lesson: {nextLesson.lessonTitle}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

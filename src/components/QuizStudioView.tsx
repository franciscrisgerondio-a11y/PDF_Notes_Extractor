import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Shuffle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Check,
} from "lucide-react";
import type {
  EnumerationList,
  MasteryLevel,
  QuizMode,
  StudyDeck,
  StudyTerm,
} from "../types/study";
import { CATEGORY_LABELS } from "../utils/export";
import {
  evaluateEnumeration,
  evaluateIdentification,
  type EnumerationEvaluation,
  type IdentificationEvaluation,
} from "../utils/matching";
import {
  collectLessonOptions,
  getListLessonMeta,
  getTermLessonMeta,
  type LessonMeta,
} from "../utils/lessons";

interface QuizStudioViewProps {
  deck: StudyDeck;
  initialMode?: QuizMode;
  initialModuleFilter?: string;
  initialLessonFilter?: string;
  initialCategoryFilter?: string;
  initialListId?: string | null;
  onRecordTermResult: (termId: string, correct: boolean, forceMastery?: MasteryLevel) => void;
  onRecordListResult: (listId: string, fullScore: boolean) => void;
  onNavigateUniversal: () => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildPatternHint(term: string): string {
  return term
    .split(/\s+/)
    .map((word) => {
      if (word.length <= 1) return word;
      return word[0] + "_".repeat(Math.min(word.length - 1, 8));
    })
    .join(" ");
}

interface QuestionSpecifiers {
  prompt: string;
  listTitle?: string;
  slotLabel?: string;
  sourceLabel?: string;
  wordCount: number;
}

function getQuestionSpecifiers(term: StudyTerm, deck: StudyDeck): QuestionSpecifiers {
  const wordCount = term.term.split(/\s+/).filter(Boolean).length;
  const parentList = term.listGroup
    ? deck.enumerationLists.find(
        (l) => l.title.toLowerCase() === term.listGroup!.toLowerCase()
      )
    : undefined;

  let slotIdx = -1;
  if (parentList) {
    slotIdx = parentList.items.findIndex(
      (item) => item.toLowerCase() === term.term.toLowerCase()
    );
  }

  const slotLabel =
    parentList && slotIdx >= 0
      ? `${parentList.ordered ? "Step" : "Item"} ${slotIdx + 1} of ${parentList.items.length}`
      : undefined;

  let prompt = (term.clue || term.definition || "").trim();
  const isLegacyWeakClue =
    /^(Listed under|Item belonging to|List item belonging to|Part of ")/i.test(prompt);

  if (isLegacyWeakClue && parentList && slotIdx >= 0) {
    const firstChar = term.term.trim().charAt(0).toUpperCase();
    const neighbor =
      parentList.ordered && parentList.items.length > 1
        ? slotIdx === 0
          ? `first item before "${parentList.items[1]}"`
          : slotIdx === parentList.items.length - 1
          ? `final item after "${parentList.items[slotIdx - 1]}"`
          : `between "${parentList.items[slotIdx - 1]}" and "${parentList.items[slotIdx + 1]}"`
        : `${wordCount} ${wordCount === 1 ? "word" : "words"}, starts with "${firstChar}"`;
    prompt = `${parentList.title} (${term.module}) · ${slotLabel} (${neighbor}).`;
  }

  return {
    prompt,
    listTitle: term.listGroup || parentList?.title,
    slotLabel,
    sourceLabel: term.sourceExcerpt || parentList?.context,
    wordCount,
  };
}

export const QuizStudioView: React.FC<QuizStudioViewProps> = ({
  deck,
  initialMode = "identification",
  initialModuleFilter = "all",
  initialLessonFilter = "all",
  initialCategoryFilter = "all",
  initialListId = null,
  onRecordTermResult,
  onRecordListResult,
  onNavigateUniversal,
}) => {
  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [moduleFilter, setModuleFilter] = useState(initialModuleFilter);
  const [lessonFilter, setLessonFilter] = useState(initialLessonFilter);
  const [categoryFilter, setCategoryFilter] = useState(initialCategoryFilter);
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);

  // Session stats
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [streak, setStreak] = useState(0);

  // Active index for Identification / MC / Flashcards
  const [cardIndex, setCardIndex] = useState(0);

  // Identification state
  const [idInput, setIdInput] = useState("");
  const [idHintShown, setIdHintShown] = useState(false);
  const [idEval, setIdEval] = useState<IdentificationEvaluation | null>(null);
  const [idOverridden, setIdOverridden] = useState(false);
  const idInputRef = useRef<HTMLInputElement | null>(null);

  // Enumeration state
  const [listIndex, setListIndex] = useState(0);
  const [enumInputs, setEnumInputs] = useState<string[]>([]);
  const [enumEval, setEnumEval] = useState<EnumerationEvaluation | null>(null);

  // Multiple Choice state
  const [mcSelected, setMcSelected] = useState<string | null>(null);

  // Flashcard state
  const [flipped, setFlipped] = useState(false);

  const [lessonCompleted, setLessonCompleted] = useState(false);

  // Matching state
  const [matchBatchIndex, setMatchBatchIndex] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [mismatchPair, setMismatchPair] = useState<{ left: string; right: string } | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setModuleFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  useEffect(() => {
    setLessonFilter(initialLessonFilter);
  }, [initialLessonFilter]);

  useEffect(() => {
    setCategoryFilter(initialCategoryFilter);
  }, [initialCategoryFilter]);

  const moduleOptions = useMemo(() => {
    const set = new Set<string>(deck.modulesFound);
    deck.terms.forEach((t) => set.add(t.module));
    return Array.from(set);
  }, [deck.modulesFound, deck.terms]);

  const lessonOptions = useMemo(
    () =>
      collectLessonOptions(
        deck.terms,
        mode === "enumeration" ? deck.enumerationLists : [],
        moduleFilter
      ),
    [deck.terms, deck.enumerationLists, moduleFilter, mode]
  );

  const allDeckLessons = useMemo(
    () =>
      collectLessonOptions(
        deck.terms,
        mode === "enumeration" ? deck.enumerationLists : [],
        "all"
      ),
    [deck.terms, deck.enumerationLists, mode]
  );

  const currentLessonIndex = useMemo(
    () =>
      lessonFilter === "all"
        ? -1
        : allDeckLessons.findIndex((opt) => opt.key === lessonFilter),
    [allDeckLessons, lessonFilter]
  );

  const currentLessonMeta: LessonMeta | null =
    currentLessonIndex >= 0 ? allDeckLessons[currentLessonIndex] : null;
  const prevLesson: LessonMeta | null =
    currentLessonIndex > 0 ? allDeckLessons[currentLessonIndex - 1] : null;
  const nextLesson: LessonMeta | null =
    currentLessonIndex >= 0
      ? currentLessonIndex + 1 < allDeckLessons.length
        ? allDeckLessons[currentLessonIndex + 1]
        : null
      : allDeckLessons[0] || null;

  const handleSelectLesson = (target: LessonMeta) => {
    if (moduleFilter !== "all" && moduleFilter !== target.module) {
      setModuleFilter(target.module);
    }
    setLessonFilter(target.key);
    setLessonCompleted(false);
  };

  const handleModuleChange = (nextModule: string) => {
    setModuleFilter(nextModule);
    if (lessonFilter !== "all") {
      const stillValid = collectLessonOptions(
        deck.terms,
        deck.enumerationLists,
        nextModule
      ).some((opt) => opt.key === lessonFilter);
      if (!stillValid) setLessonFilter("all");
    }
  };

  const activeTerms = useMemo(() => {
    const filtered = deck.terms.filter((t) => {
      if (moduleFilter !== "all" && t.module !== moduleFilter) return false;
      if (lessonFilter !== "all" && getTermLessonMeta(t).key !== lessonFilter) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
      if (unmasteredOnly && t.mastery === "mastered") return false;
      return true;
    });
    return shuffleSeed > 0 ? shuffleArray(filtered) : filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck.id, moduleFilter, lessonFilter, categoryFilter, unmasteredOnly, shuffleSeed]);

  const activeLists = useMemo(() => {
    const filtered = deck.enumerationLists.filter((l) => {
      if (moduleFilter !== "all" && l.module !== moduleFilter) return false;
      if (lessonFilter !== "all" && getListLessonMeta(l).key !== lessonFilter) return false;
      if (unmasteredOnly && l.mastery === "mastered") return false;
      return true;
    });
    if (initialListId) {
      const targetIdx = filtered.findIndex((l) => l.id === initialListId);
      if (targetIdx > 0) {
        const target = filtered[targetIdx];
        const rest = filtered.filter((l) => l.id !== initialListId);
        return [target, ...rest];
      }
    }
    return filtered;
  }, [deck.enumerationLists, moduleFilter, lessonFilter, unmasteredOnly, initialListId]);

  // Reset question state when list/index/mode changes
  useEffect(() => {
    setCardIndex(0);
    setListIndex(0);
    setMatchBatchIndex(0);
    setLessonCompleted(false);
    setIdInput("");
    setIdHintShown(false);
    setIdEval(null);
    setIdOverridden(false);
    setMcSelected(null);
    setFlipped(false);
    setMatchedIds(new Set());
    setSelectedLeftId(null);
    setSelectedRightId(null);
  }, [mode, moduleFilter, lessonFilter, categoryFilter, unmasteredOnly, shuffleSeed, deck.id]);

  const currentTerm: StudyTerm | undefined = activeTerms[cardIndex];
  const currentList: EnumerationList | undefined = activeLists[listIndex];

  useEffect(() => {
    if (currentList) {
      setEnumInputs(Array(currentList.items.length).fill(""));
      setEnumEval(null);
    }
  }, [currentList?.id, listIndex]);

  const currentSpecifiers = useMemo(
    () => (currentTerm ? getQuestionSpecifiers(currentTerm, deck) : null),
    [currentTerm, deck]
  );

  // Build 4 Multiple Choice options prioritizing sibling items in the same list or module
  const mcOptions = useMemo(() => {
    if (!currentTerm) return [];
    const curDef = currentTerm.definition.toLowerCase();
    const curClue = currentTerm.clue.toLowerCase();
    const isValidDistractor = (t: StudyTerm) =>
      t.id !== currentTerm.id &&
      t.term.toLowerCase() !== currentTerm.term.toLowerCase() &&
      t.definition.toLowerCase() !== curDef &&
      t.clue.toLowerCase() !== curClue;

    const sameList = currentTerm.listGroup
      ? deck.terms.filter(
          (t) =>
            isValidDistractor(t) &&
            t.listGroup?.toLowerCase() === currentTerm.listGroup!.toLowerCase()
        )
      : [];
    const sameModCat = deck.terms.filter(
      (t) =>
        isValidDistractor(t) &&
        t.module === currentTerm.module &&
        t.category === currentTerm.category &&
        t.listGroup !== currentTerm.listGroup
    );
    const sameCat = deck.terms.filter(
      (t) =>
        isValidDistractor(t) &&
        t.category === currentTerm.category &&
        t.module !== currentTerm.module
    );
    const others = deck.terms.filter(
      (t) => isValidDistractor(t) && t.category !== currentTerm.category
    );

    const seenTerms = new Set<string>([currentTerm.term.toLowerCase()]);
    const distractors: StudyTerm[] = [];
    for (const candidate of [
      ...shuffleArray(sameList),
      ...shuffleArray(sameModCat),
      ...shuffleArray(sameCat),
      ...shuffleArray(others),
    ]) {
      const key = candidate.term.toLowerCase();
      if (!seenTerms.has(key)) {
        seenTerms.add(key);
        distractors.push(candidate);
        if (distractors.length === 3) break;
      }
    }

    return shuffleArray([currentTerm, ...distractors]);
  }, [currentTerm, deck.terms]);

  // Build Matching batch (up to 5 pairs with unique definitions on the right)
  const matchingBatch = useMemo(() => {
    if (activeTerms.length === 0) return [];
    const start = (matchBatchIndex * 5) % activeTerms.length;
    const ordered = [...activeTerms.slice(start), ...activeTerms.slice(0, start)];
    const picked: StudyTerm[] = [];
    const seenTerms = new Set<string>();
    const seenDefs = new Set<string>();

    for (const candidate of ordered) {
      const termKey = candidate.term.toLowerCase();
      const defText = (/^(Item \d+ of \d+|Listed under )/i.test(candidate.definition)
        ? candidate.clue || candidate.definition
        : candidate.definition
      )
        .trim()
        .toLowerCase();
      if (!seenTerms.has(termKey) && !seenDefs.has(defText)) {
        seenTerms.add(termKey);
        seenDefs.add(defText);
        picked.push(candidate);
        if (picked.length === 5) break;
      }
    }
    return picked;
  }, [activeTerms, matchBatchIndex]);

  const shuffledRightMatch = useMemo(() => {
    return shuffleArray(matchingBatch);
  }, [matchingBatch]);

  const handleIdentificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTerm || idEval) return;
    const res = evaluateIdentification(idInput, currentTerm);
    setIdEval(res);
    const isCorrect = res.status === "exact" || res.status === "close";
    onRecordTermResult(currentTerm.id, isCorrect);
    setSessionTotal((p) => p + 1);
    if (isCorrect) {
      setSessionCorrect((p) => p + 1);
      setStreak((p) => p + 1);
    } else {
      setStreak(0);
    }
  };

  const handleOverrideCorrect = () => {
    if (!currentTerm || idOverridden) return;
    setIdOverridden(true);
    onRecordTermResult(currentTerm.id, true);
    setSessionCorrect((p) => p + 1);
    setStreak((p) => p + 1);
  };

  const handleNextCard = () => {
    setIdInput("");
    setIdHintShown(false);
    setIdEval(null);
    setIdOverridden(false);
    setMcSelected(null);
    setFlipped(false);
    if (cardIndex + 1 >= activeTerms.length) {
      setLessonCompleted(true);
      return;
    }
    setCardIndex((prev) => prev + 1);
    setTimeout(() => idInputRef.current?.focus(), 30);
  };

  const handleRestartLesson = () => {
    setCardIndex(0);
    setListIndex(0);
    setMatchBatchIndex(0);
    setLessonCompleted(false);
    setIdInput("");
    setIdHintShown(false);
    setIdEval(null);
    setIdOverridden(false);
    setMcSelected(null);
    setFlipped(false);
    setMatchedIds(new Set());
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setTimeout(() => idInputRef.current?.focus(), 30);
  };

  const handleEnumerationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentList || enumEval) return;
    const evaluation = evaluateEnumeration(enumInputs, currentList);
    setEnumEval(evaluation);
    const fullScore = evaluation.matchedCount === evaluation.totalCount;
    onRecordListResult(currentList.id, fullScore);
    setSessionTotal((p) => p + 1);
    if (fullScore) {
      setSessionCorrect((p) => p + 1);
      setStreak((p) => p + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextList = () => {
    if (listIndex + 1 >= activeLists.length) {
      setLessonCompleted(true);
      return;
    }
    setListIndex((prev) => prev + 1);
  };

  const handleMcSelect = (optionTerm: StudyTerm) => {
    if (!currentTerm || mcSelected) return;
    setMcSelected(optionTerm.id);
    const isCorrect = optionTerm.id === currentTerm.id;
    onRecordTermResult(currentTerm.id, isCorrect);
    setSessionTotal((p) => p + 1);
    if (isCorrect) {
      setSessionCorrect((p) => p + 1);
      setStreak((p) => p + 1);
    } else {
      setStreak(0);
    }
  };

  const handleFlashcardGrade = (grade: MasteryLevel) => {
    if (!currentTerm) return;
    const isCorrect = grade !== "learning";
    onRecordTermResult(currentTerm.id, isCorrect, grade);
    setSessionTotal((p) => p + 1);
    if (isCorrect) {
      setSessionCorrect((p) => p + 1);
      setStreak((p) => p + 1);
    } else {
      setStreak(0);
    }
    handleNextCard();
  };

  // Matching interaction
  useEffect(() => {
    if (!selectedLeftId || !selectedRightId) return;
    if (selectedLeftId === selectedRightId) {
      const nextSet = new Set(matchedIds);
      nextSet.add(selectedLeftId);
      setMatchedIds(nextSet);
      onRecordTermResult(selectedLeftId, true);
      setSessionTotal((p) => p + 1);
      setSessionCorrect((p) => p + 1);
      setStreak((p) => p + 1);
      setSelectedLeftId(null);
      setSelectedRightId(null);
    } else {
      setMismatchPair({ left: selectedLeftId, right: selectedRightId });
      setSessionTotal((p) => p + 1);
      setStreak(0);
      const timer = setTimeout(() => {
        setMismatchPair(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 550);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLeftId, selectedRightId]);

  const accuracyPct =
    sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Quiz Workspace Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Memorization Studio · {deck.deckTitle}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mt-0.5">
            Active Recall &amp; Quiz Modes
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
          <span>
            Session: <strong className="text-slate-900 dark:text-slate-100">{sessionCorrect}/{sessionTotal}</strong>{" "}
            ({accuracyPct}%)
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Streak: <strong className="text-blue-700 dark:text-blue-400">{streak}</strong>
          </span>
        </div>
      </div>

      {/* Mode Switcher + Scope Filters */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {[
              { id: "identification", label: "Identification" },
              { id: "enumeration", label: "Enumeration" },
              { id: "multiple_choice", label: "Multiple Choice" },
              { id: "matching", label: "Matching Pairs" },
              { id: "flashcards", label: "Flashcards" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as QuizMode)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === m.id
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter quiz by module"
              value={moduleFilter}
              onChange={(e) => handleModuleChange(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Modules</option>
              {moduleOptions.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter quiz by lesson"
              value={lessonFilter}
              onChange={(e) => setLessonFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[220px] truncate focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Lessons</option>
              {lessonOptions.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {moduleFilter === "all" ? opt.fullLabel : opt.lessonTitle}
                </option>
              ))}
            </select>

            {mode !== "enumeration" && (
              <select
                aria-label="Filter quiz by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">All Categories</option>
                <option value="person">Human Names</option>
                <option value="event">Events</option>
                <option value="term">Defined Terms</option>
                <option value="list_item">List Items</option>
              </select>
            )}

            <button
              type="button"
              onClick={() => setUnmasteredOnly((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                unmasteredOnly
                  ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              Unmastered Only
            </button>

            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mode 1: IDENTIFICATION */}
      {!lessonCompleted && mode === "identification" && (
        <div className="max-w-3xl mx-auto">
          {!currentTerm ? (
            <EmptyQuizState onViewList={onNavigateUniversal} />
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                <span>
                  {currentTerm.module} · {getTermLessonMeta(currentTerm).lessonTitle} ·{" "}
                  {CATEGORY_LABELS[currentTerm.category]}
                </span>
                <span>
                  Item {cardIndex + 1} of {activeTerms.length}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Identify the {CATEGORY_LABELS[currentTerm.category].toLowerCase()}
                </p>

                {(currentSpecifiers?.listTitle || currentSpecifiers?.slotLabel) && (
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    {currentSpecifiers.listTitle && (
                      <p>
                        <span className="font-medium text-slate-500 dark:text-slate-400">List:</span>{" "}
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {currentSpecifiers.listTitle}
                        </span>
                      </p>
                    )}
                    <p className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {currentSpecifiers.slotLabel && (
                        <span>{currentSpecifiers.slotLabel} · </span>
                      )}
                      <span>
                        {currentSpecifiers.wordCount}{" "}
                        {currentSpecifiers.wordCount === 1 ? "word" : "words"}
                      </span>
                    </p>
                  </div>
                )}

                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {currentSpecifiers?.prompt}
                </h2>
                {currentSpecifiers?.sourceLabel && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Source: {currentSpecifiers.sourceLabel}
                  </p>
                )}
              </div>

              {idHintShown && !idEval && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono">
                  Pattern hint: {buildPatternHint(currentTerm.term)} (
                  {currentTerm.term.split(/\s+/).length} word
                  {currentTerm.term.split(/\s+/).length > 1 ? "s" : ""})
                </div>
              )}

              <form onSubmit={handleIdentificationSubmit} className="space-y-4">
                <input
                  ref={idInputRef}
                  type="text"
                  value={idInput}
                  disabled={Boolean(idEval)}
                  onChange={(e) => setIdInput(e.target.value)}
                  placeholder="Type the exact name, event, or term..."
                  autoFocus
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 dark:disabled:bg-slate-800/60"
                />

                {!idEval ? (
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIdHintShown(true)}
                      disabled={idHintShown}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>Reveal Letter Pattern</span>
                    </button>

                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                    >
                      Check Answer
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 pt-2">
                    <div
                      className={`rounded-lg border p-4 space-y-2 ${
                        idEval.status === "exact" || idOverridden
                          ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-200"
                          : idEval.status === "close"
                          ? "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/50 dark:text-amber-200"
                          : "border-red-200 bg-red-50 text-red-900 dark:border-red-800/80 dark:bg-red-950/50 dark:text-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        {idEval.status === "exact" || idOverridden ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                            <span>
                              {idOverridden ? "Counted as Correct" : "Exact Match"}
                            </span>
                          </>
                        ) : idEval.status === "close" ? (
                          <>
                            <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                            <span>Close Match (Accepted)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-700 dark:text-red-400" />
                            <span>Incorrect</span>
                          </>
                        )}
                      </div>
                      <p className="text-sm">
                        Expected answer:{" "}
                        <strong className="font-semibold">{currentTerm.term}</strong>
                      </p>
                      <p className="text-xs leading-relaxed opacity-90">
                        {currentTerm.definition}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {idEval.status === "incorrect" && !idOverridden ? (
                        <button
                          type="button"
                          onClick={handleOverrideCorrect}
                          className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 underline underline-offset-4"
                        >
                          I had the right concept — mark as correct
                        </button>
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={handleNextCard}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                      >
                        <span>
                          {cardIndex + 1 >= activeTerms.length ? "Finish Lesson" : "Next Item"}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      )}

      {/* Completion State for all modes */}
      {lessonCompleted && (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {currentLessonMeta ? currentLessonMeta.fullLabel : "Quiz Set Complete"}
              </p>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {currentLessonMeta ? "Lesson Finished" : "All Items Finished"}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                Session score: {sessionCorrect}/{sessionTotal} ({accuracyPct}%) · Streak: {streak}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(prevLesson)}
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
                onClick={handleRestartLesson}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Repeat</span>
              </button>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(nextLesson)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                >
                  <span>Next Lesson: {nextLesson.lessonTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: ENUMERATION */}
      {!lessonCompleted && mode === "enumeration" && (
        <div className="max-w-3xl mx-auto">
          {!currentList ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                No enumeration lists match the current filter.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Clear the module, lesson, or unmastered filter, or add a list in the Enumerations tab.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                <span>
                  {currentList.module} · {getListLessonMeta(currentList).lessonTitle} ·{" "}
                  {currentList.items.length} items ·{" "}
                  {currentList.ordered ? "Exact order required" : "Any order accepted"}
                </span>
                <span>
                  List {listIndex + 1} of {activeLists.length}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Enumerate</p>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {currentList.title}
                </h2>
                {currentList.context && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">{currentList.context}</p>
                )}
              </div>

              <form onSubmit={handleEnumerationSubmit} className="space-y-4">
                <div className="space-y-2.5">
                  {currentList.items.map((_, idx) => {
                    const slotResult = enumEval?.slotResults[idx];
                    const borderStyle = !slotResult
                      ? "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                      : slotResult.status === "exact" || slotResult.status === "close"
                      ? "border-emerald-500 bg-emerald-50/40 dark:border-emerald-600 dark:bg-emerald-950/40"
                      : slotResult.status === "wrong_position"
                      ? "border-amber-500 bg-amber-50/40 dark:border-amber-600 dark:bg-amber-950/40"
                      : "border-red-400 bg-red-50/40 dark:border-red-600 dark:bg-red-950/40";

                    return (
                      <div key={`${currentList.id}-slot-${idx}`} className="flex items-center gap-3">
                        <span className="w-6 text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500 shrink-0 text-right">
                          {idx + 1}.
                        </span>
                        <input
                          type="text"
                          disabled={Boolean(enumEval)}
                          value={enumInputs[idx] || ""}
                          onChange={(e) => {
                            const next = [...enumInputs];
                            next[idx] = e.target.value;
                            setEnumInputs(next);
                          }}
                          placeholder={`Item ${idx + 1}`}
                          className={`flex-1 rounded-lg border px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 ${borderStyle}`}
                        />
                        {slotResult && (
                          <span className="text-xs font-medium w-28 shrink-0">
                            {slotResult.status === "exact" ? (
                              <span className="text-emerald-700 dark:text-emerald-400">Exact</span>
                            ) : slotResult.status === "close" ? (
                              <span className="text-emerald-700 dark:text-emerald-400">Matched</span>
                            ) : slotResult.status === "wrong_position" ? (
                              <span className="text-amber-700 dark:text-amber-400">Wrong slot</span>
                            ) : (
                              <span className="text-red-700 dark:text-red-400">Missed</span>
                            )}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!enumEval ? (
                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                    >
                      Check Enumeration
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 pt-2">
                    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                        Score: {enumEval.matchedCount} / {enumEval.totalCount} recalled
                      </p>
                      {enumEval.missingItems.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-red-700 dark:text-red-400">
                            Missed items to review:
                          </p>
                          <ul className="list-disc pl-5 text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
                            {enumEval.missingItems.map((m, i) => (
                              <li key={i}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="pt-1">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Complete Answer Key:
                        </p>
                        <p className="text-xs text-slate-800 dark:text-slate-200 mt-0.5">
                          {currentList.items.join(" · ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextList}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                      >
                        <span>
                          {listIndex + 1 >= activeLists.length
                            ? "Finish Lesson"
                            : "Next Enumeration"}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      )}

      {/* Mode 3: MULTIPLE CHOICE */}
      {!lessonCompleted && mode === "multiple_choice" && (
        <div className="max-w-3xl mx-auto">
          {!currentTerm ? (
            <EmptyQuizState onViewList={onNavigateUniversal} />
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                <span>
                  {currentTerm.module} · {getTermLessonMeta(currentTerm).lessonTitle} ·{" "}
                  {CATEGORY_LABELS[currentTerm.category]}
                </span>
                <span>
                  Question {cardIndex + 1} of {activeTerms.length}
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Select the matching term
                </p>
                {(currentSpecifiers?.listTitle || currentSpecifiers?.slotLabel) && (
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {currentSpecifiers.listTitle && (
                      <span>
                        <span className="font-medium text-slate-500 dark:text-slate-400">List:</span>{" "}
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {currentSpecifiers.listTitle}
                        </span>
                      </span>
                    )}
                    {currentSpecifiers.slotLabel && (
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        · {currentSpecifiers.slotLabel}
                      </span>
                    )}
                  </div>
                )}
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {currentSpecifiers?.prompt}
                </h2>
                {currentSpecifiers?.sourceLabel && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Source: {currentSpecifiers.sourceLabel}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {mcOptions.map((opt, idx) => {
                  const isChosen = mcSelected === opt.id;
                  const isCorrect = opt.id === currentTerm.id;
                  let btnStyle =
                    "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-500 text-slate-900 dark:text-slate-100";
                  if (mcSelected) {
                    if (isCorrect) {
                      btnStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200";
                    } else if (isChosen) {
                      btnStyle =
                        "border-red-400 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/50 dark:text-red-200";
                    } else {
                      btnStyle =
                        "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(mcSelected)}
                      onClick={() => handleMcSelect(opt)}
                      className={`w-full text-left rounded-lg border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500">
                          {idx + 1}.
                        </span>
                        <span>{opt.term}</span>
                      </span>
                      {mcSelected && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                      )}
                      {mcSelected && isChosen && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {mcSelected && (
                <div className="pt-2 space-y-4">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-slate-100">{currentTerm.term}:</strong>{" "}
                    {currentTerm.definition}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextCard}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                    >
                      <span>
                        {cardIndex + 1 >= activeTerms.length ? "Finish Lesson" : "Next Question"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mode 4: MATCHING PAIRS */}
      {!lessonCompleted && mode === "matching" && (
        <div className="max-w-5xl mx-auto">
          {matchingBatch.length < 2 ? (
            <EmptyQuizState onViewList={onNavigateUniversal} />
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Connect each term to its meaning
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                    Matched {matchedIds.size} of {matchingBatch.length} pairs in this set
                  </p>
                </div>

                {matchedIds.size === matchingBatch.length && (
                  <button
                    type="button"
                    onClick={() => {
                      if ((matchBatchIndex + 1) * 5 >= activeTerms.length) {
                        setLessonCompleted(true);
                        return;
                      }
                      setMatchBatchIndex(matchBatchIndex + 1);
                      setMatchedIds(new Set());
                      setSelectedLeftId(null);
                      setSelectedRightId(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>
                      {(matchBatchIndex + 1) * 5 >= activeTerms.length
                        ? "Finish Lesson"
                        : "Next 5 Pairs"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Terms */}
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Terms, Names &amp; Events
                  </p>
                  {matchingBatch.map((item) => {
                    const isMatched = matchedIds.has(item.id);
                    const isSelected = selectedLeftId === item.id;
                    const isMismatch = mismatchPair?.left === item.id;

                    return (
                      <button
                        key={`left-${item.id}`}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedLeftId(item.id)}
                        className={`w-full text-left rounded-lg border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between gap-2 ${
                          isMatched
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-200"
                            : isMismatch
                            ? "border-red-400 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/50 dark:text-red-200"
                            : isSelected
                            ? "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200"
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-500 text-slate-900 dark:text-slate-100"
                        }`}
                      >
                        <span>{item.term}</span>
                        {isMatched && <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Definitions */}
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Meanings &amp; Context
                  </p>
                  {shuffledRightMatch.map((item) => {
                    const isMatched = matchedIds.has(item.id);
                    const isSelected = selectedRightId === item.id;
                    const isMismatch = mismatchPair?.right === item.id;

                    return (
                      <button
                        key={`right-${item.id}`}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedRightId(item.id)}
                        className={`w-full text-left rounded-lg border px-4 py-3 text-xs leading-relaxed transition-colors ${
                          isMatched
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-200"
                            : isMismatch
                            ? "border-red-400 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/50 dark:text-red-200"
                            : isSelected
                            ? "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200"
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {/^(Item \d+ of \d+|Listed under )/i.test(item.definition)
                          ? getQuestionSpecifiers(item, deck).prompt
                          : item.definition}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 5: FLASHCARDS */}
      {!lessonCompleted && mode === "flashcards" && (
        <div className="max-w-2xl mx-auto space-y-5">
          {!currentTerm ? (
            <EmptyQuizState onViewList={onNavigateUniversal} />
          ) : (
            <>
              <div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className="cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 min-h-[280px] flex flex-col justify-between transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  <span>
                    {currentTerm.module} · {getTermLessonMeta(currentTerm).lessonTitle} ·{" "}
                    {CATEGORY_LABELS[currentTerm.category]}
                  </span>
                  <span>
                    Card {cardIndex + 1} of {activeTerms.length}
                  </span>
                </div>

                <div className="py-6 text-center space-y-3">
                  {!flipped ? (
                    <>
                      <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100 text-balance">
                        {currentTerm.term}
                      </h2>
                      {currentTerm.listGroup && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          From list: {currentTerm.listGroup}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                        {currentTerm.term}
                      </p>
                      <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed max-w-xl mx-auto">
                        {currentTerm.definition}
                      </p>
                      {currentTerm.sourceExcerpt && (
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                          {currentTerm.sourceExcerpt}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click card or press Space to {flipped ? "show front" : "reveal meaning"}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleFlashcardGrade("learning")}
                  className="px-4 py-2 text-xs font-medium text-red-700 dark:text-red-300 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800/80 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/50 whitespace-nowrap shrink-0"
                >
                  Needs Review
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashcardGrade("learning")}
                  className="px-4 py-2 text-xs font-medium text-amber-800 dark:text-amber-300 bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/80 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/50 whitespace-nowrap shrink-0"
                >
                  Almost Got It
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashcardGrade("mastered")}
                  className="px-5 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg whitespace-nowrap shrink-0"
                >
                  Mastered
                </button>
              </div>
            </>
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
              onClick={() => handleSelectLesson(prevLesson)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 max-w-xs truncate"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Previous: {prevLesson.lessonTitle}</span>
            </button>
          )}
        </div>

        {nextLesson && (
          <button
            type="button"
            onClick={() => handleSelectLesson(nextLesson)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 max-w-xs truncate"
          >
            <span className="truncate">Next Lesson: {nextLesson.lessonTitle}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};

const EmptyQuizState: React.FC<{ onViewList: () => void }> = ({ onViewList }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
      No items match your active quiz filters.
    </p>
    <p className="text-xs text-slate-500 dark:text-slate-400">
      Try selecting &ldquo;All Modules&rdquo;, &ldquo;All Lessons&rdquo;, clearing &ldquo;Unmastered Only&rdquo;, or inspecting the universal list.
    </p>
    <button
      type="button"
      onClick={onViewList}
      className="mt-2 inline-flex items-center px-4 py-2 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60"
    >
      Open Universal List
    </button>
  </div>
);

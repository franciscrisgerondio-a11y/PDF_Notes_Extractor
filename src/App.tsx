import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { FPE101_DECK } from "./data/fpe101Deck";
import { PdfIngestView } from "./components/PdfIngestView";
import { UniversalListView } from "./components/UniversalListView";
import { EnumerationsView } from "./components/EnumerationsView";
import { QuizStudioView } from "./components/QuizStudioView";
import { StudyView } from "./components/StudyView";
import type {
  AppView,
  EnumerationList,
  MasteryLevel,
  QuizMode,
  StudyDeck,
  StudyTerm,
} from "./types/study";

const STORAGE_KEY = "lexicon-recall-decks-v3";
const ACTIVE_DECK_KEY = "lexicon-recall-active-deck-v3";
const LEGACY_STORAGE_KEY = "lexicon-recall-decks-v2";
const LEGACY_ACTIVE_KEY = "lexicon-recall-active-deck-v2";
const THEME_STORAGE_KEY = "lexicon-recall-theme";

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
  } catch {
    // Ignore storage errors
  }
  return "light";
}

function refreshBuiltinDeck(saved: StudyDeck): StudyDeck {
  if (saved.id !== FPE101_DECK.id) return saved;
  const savedTermProgress = new Map<string, StudyTerm>();
  saved.terms.forEach((t) => {
    savedTermProgress.set(t.term.toLowerCase(), t);
  });
  const savedListProgress = new Map<string, EnumerationList>();
  saved.enumerationLists.forEach((l) => {
    savedListProgress.set(l.title.toLowerCase(), l);
  });

  return {
    ...FPE101_DECK,
    terms: FPE101_DECK.terms.map((fresh) => {
      const prev = savedTermProgress.get(fresh.term.toLowerCase());
      if (!prev) return fresh;
      return {
        ...fresh,
        mastery: prev.mastery,
        correctCount: prev.correctCount,
        attemptCount: prev.attemptCount,
        starred: prev.starred,
      };
    }),
    enumerationLists: FPE101_DECK.enumerationLists.map((freshList) => {
      const prevList = savedListProgress.get(freshList.title.toLowerCase());
      if (!prevList) return freshList;
      return {
        ...freshList,
        mastery: prevList.mastery,
        correctCount: prevList.correctCount,
        attemptCount: prevList.attemptCount,
      };
    }),
  };
}

function loadInitialDecks(): StudyDeck[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((d) => refreshBuiltinDeck(d));
      }
    }
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
        return legacyParsed.map((d) => refreshBuiltinDeck(d));
      }
    }
    return [FPE101_DECK];
  } catch {
    return [FPE101_DECK];
  }
}

export default function App() {
  const [decks, setDecks] = useState<StudyDeck[]>(loadInitialDecks);
  const [activeDeckId, setActiveDeckId] = useState<string | null>(() => {
    try {
      return (
        localStorage.getItem(ACTIVE_DECK_KEY) ||
        localStorage.getItem(LEGACY_ACTIVE_KEY) ||
        FPE101_DECK.id
      );
    } catch {
      return FPE101_DECK.id;
    }
  });

  const [view, setView] = useState<AppView>(() =>
    loadInitialDecks().length > 0 ? "universal" : "ingest"
  );

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  // Quiz launch deep-links
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>("identification");
  const [quizModuleFilter, setQuizModuleFilter] = useState("all");
  const [quizLessonFilter, setQuizLessonFilter] = useState("all");
  const [quizCategoryFilter, setQuizCategoryFilter] = useState("all");
  const [quizListId, setQuizListId] = useState<string | null>(null);

  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    } catch {
      // Ignore storage quota errors
    }
  }, [decks]);

  useEffect(() => {
    try {
      if (activeDeckId) {
        localStorage.setItem(ACTIVE_DECK_KEY, activeDeckId);
      } else {
        localStorage.removeItem(ACTIVE_DECK_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeDeckId]);

  const activeDeck =
    decks.find((d) => d.id === activeDeckId) || decks[0] || null;

  const updateActiveDeck = (updater: (deck: StudyDeck) => StudyDeck) => {
    if (!activeDeck) return;
    setDecks((prev) =>
      prev.map((d) => (d.id === activeDeck.id ? updater(d) : d))
    );
  };

  const handleDeckCreated = (newDeck: StudyDeck) => {
    setDecks((prev) => [newDeck, ...prev]);
    setActiveDeckId(newDeck.id);
    setView("universal");
  };

  const handleLoadSampleDeck = () => {
    const existing = decks.find((d) => d.id === FPE101_DECK.id);
    if (!existing) {
      setDecks((prev) => [FPE101_DECK, ...prev]);
    }
    setActiveDeckId(FPE101_DECK.id);
    setView("universal");
  };

  const handleDeleteDeck = (deckId: string) => {
    setDecks((prev) => {
      const next = prev.filter((d) => d.id !== deckId);
      if (activeDeckId === deckId) {
        setActiveDeckId(next[0]?.id || null);
      }
      if (next.length === 0) {
        setView("ingest");
      }
      return next;
    });
  };

  const handleAddTerm = (
    termInput: Omit<StudyTerm, "id" | "mastery" | "correctCount" | "attemptCount">
  ) => {
    updateActiveDeck((deck) => {
      const created: StudyTerm = {
        ...termInput,
        id: `term-${Date.now()}`,
        mastery: "unstudied",
        correctCount: 0,
        attemptCount: 0,
      };
      const modules = new Set(deck.modulesFound);
      modules.add(created.module);
      return {
        ...deck,
        modulesFound: Array.from(modules),
        terms: [created, ...deck.terms],
      };
    });
  };

  const handleToggleStar = (termId: string) => {
    updateActiveDeck((deck) => ({
      ...deck,
      terms: deck.terms.map((t) =>
        t.id === termId ? { ...t, starred: !t.starred } : t
      ),
    }));
  };

  const handleDeleteTerm = (termId: string) => {
    updateActiveDeck((deck) => ({
      ...deck,
      terms: deck.terms.filter((t) => t.id !== termId),
    }));
  };

  const handleResetMastery = () => {
    updateActiveDeck((deck) => ({
      ...deck,
      terms: deck.terms.map((t) => ({
        ...t,
        mastery: "unstudied",
        correctCount: 0,
        attemptCount: 0,
      })),
      enumerationLists: deck.enumerationLists.map((l) => ({
        ...l,
        mastery: "unstudied",
        correctCount: 0,
        attemptCount: 0,
      })),
    }));
  };

  const handleRecordTermResult = (
    termId: string,
    correct: boolean,
    forceMastery?: MasteryLevel
  ) => {
    updateActiveDeck((deck) => ({
      ...deck,
      terms: deck.terms.map((t) => {
        if (t.id !== termId) return t;
        const attemptCount = t.attemptCount + 1;
        const correctCount = t.correctCount + (correct ? 1 : 0);
        const mastery: MasteryLevel = forceMastery
          ? forceMastery
          : correct
          ? correctCount >= 2
            ? "mastered"
            : "learning"
          : "learning";
        return { ...t, attemptCount, correctCount, mastery };
      }),
    }));
  };

  const handleRecordListResult = (listId: string, fullScore: boolean) => {
    updateActiveDeck((deck) => ({
      ...deck,
      enumerationLists: deck.enumerationLists.map((l) => {
        if (l.id !== listId) return l;
        const attemptCount = l.attemptCount + 1;
        const correctCount = l.correctCount + (fullScore ? 1 : 0);
        const mastery: MasteryLevel = fullScore ? "mastered" : "learning";
        return { ...l, attemptCount, correctCount, mastery };
      }),
    }));
  };

  const handleAddList = (
    listInput: Omit<EnumerationList, "id" | "mastery" | "correctCount" | "attemptCount">
  ) => {
    updateActiveDeck((deck) => {
      const listId = `enum-${Date.now()}`;
      const newList: EnumerationList = {
        ...listInput,
        id: listId,
        mastery: "unstudied",
        correctCount: 0,
        attemptCount: 0,
      };
      // Also ensure every item in the new list appears in the universal terms directory
      const existing = new Set(deck.terms.map((t) => t.term.toLowerCase()));
      const extraTerms: StudyTerm[] = listInput.items
        .filter((item) => !existing.has(item.toLowerCase()))
        .map((item, idx) => {
          const total = listInput.items.length;
          const words = item.split(/\s+/).filter(Boolean);
          const firstChar = item.trim().charAt(0).toUpperCase();
          const slotLabel = listInput.ordered
            ? `Step ${idx + 1} of ${total}`
            : `Entry ${idx + 1} of ${total}`;
          const neighborCue =
            listInput.ordered && total > 1
              ? idx === 0
                ? `first item before "${listInput.items[1]}"`
                : idx === total - 1
                ? `final item following "${listInput.items[idx - 1]}"`
                : `between "${listInput.items[idx - 1]}" and "${listInput.items[idx + 1]}"`
              : `${words.length} ${words.length === 1 ? "word" : "words"}, starts with "${firstChar}"`;

          return {
            id: `${listId}-item-${idx}`,
            term: item,
            category: "list_item",
            module: listInput.module,
            lesson: listInput.lesson,
            listGroup: listInput.title,
            definition: listInput.context
              ? `${slotLabel} in "${listInput.title}" (${listInput.context}) — ${neighborCue}.`
              : `${slotLabel} in "${listInput.title}" (${neighborCue}).`,
            clue: `${listInput.title} (${listInput.module}) · ${slotLabel} (${neighborCue}).`,
            sourceExcerpt: listInput.context || undefined,
            mastery: "unstudied",
            correctCount: 0,
            attemptCount: 0,
          };
        });

      return {
        ...deck,
        enumerationLists: [newList, ...deck.enumerationLists],
        terms: [...deck.terms, ...extraTerms],
      };
    });
  };

  const launchQuiz = (
    mode: QuizMode,
    moduleFilter = "all",
    categoryFilter = "all",
    listId: string | null = null,
    lessonFilter = "all"
  ) => {
    setQuizInitialMode(mode);
    setQuizModuleFilter(moduleFilter);
    setQuizLessonFilter(lessonFilter);
    setQuizCategoryFilter(categoryFilter);
    setQuizListId(listId);
    setView("quiz");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Clean Top Bar: 3-zone on desktop, non-clipping nav row on mobile */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 md:sticky md:top-0 z-30 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-14 sm:h-16 flex items-center justify-between gap-4 md:gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => setView("ingest")}
              className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Lexicon Recall
            </button>

            {/* Zone 2: Clean single-line text navigation links (desktop) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <button
                type="button"
                onClick={() => setView("ingest")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
                  view === "ingest"
                    ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Import PDF
              </button>
              <button
                type="button"
                disabled={!activeDeck}
                onClick={() => setView("study")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
                  view === "study"
                    ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Study
              </button>
              <button
                type="button"
                disabled={!activeDeck}
                onClick={() => setView("universal")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
                  view === "universal"
                    ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Universal List
              </button>
              <button
                type="button"
                disabled={!activeDeck}
                onClick={() => setView("enumerations")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
                  view === "enumerations"
                    ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Enumerations
              </button>
              <button
                type="button"
                disabled={!activeDeck}
                onClick={() => launchQuiz("identification")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
                  view === "quiz"
                    ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                Quiz Studio
              </button>
            </nav>

            {/* Zone 3: Theme Toggle + Primary Action */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              {activeDeck ? (
                <button
                  type="button"
                  onClick={() => launchQuiz("identification")}
                  className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Start Quiz
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLoadSampleDeck}
                  className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Open FPE 101 Deck
                </button>
              )}
            </div>
          </div>

          {/* Mobile navigation row */}
          <nav className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-slate-100 dark:border-slate-800 py-2 text-xs font-medium">
            <button
              type="button"
              onClick={() => setView("ingest")}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                view === "ingest"
                  ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent text-slate-600 dark:text-slate-400"
              }`}
            >
              Import PDF
            </button>
            <button
              type="button"
              disabled={!activeDeck}
              onClick={() => setView("study")}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
                view === "study"
                  ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent text-slate-600 dark:text-slate-400"
              }`}
            >
              Study
            </button>
            <button
              type="button"
              disabled={!activeDeck}
              onClick={() => setView("universal")}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
                view === "universal"
                  ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent text-slate-600 dark:text-slate-400"
              }`}
            >
              Universal List
            </button>
            <button
              type="button"
              disabled={!activeDeck}
              onClick={() => setView("enumerations")}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
                view === "enumerations"
                  ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent text-slate-600 dark:text-slate-400"
              }`}
            >
              Enumerations
            </button>
            <button
              type="button"
              disabled={!activeDeck}
              onClick={() => launchQuiz("identification")}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
                view === "quiz"
                  ? "border-blue-700 dark:border-blue-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent text-slate-600 dark:text-slate-400"
              }`}
            >
              Quiz Studio
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {view === "ingest" || !activeDeck ? (
          <PdfIngestView
            decks={decks}
            activeDeckId={activeDeck?.id || null}
            onSelectDeck={(id) => {
              setActiveDeckId(id);
              setView("universal");
            }}
            onDeleteDeck={handleDeleteDeck}
            onDeckCreated={handleDeckCreated}
            onLoadSampleDeck={handleLoadSampleDeck}
          />
        ) : view === "study" ? (
          <StudyView
            deck={activeDeck}
            onToggleStar={handleToggleStar}
            onRecordTermResult={handleRecordTermResult}
            onRecordListResult={handleRecordListResult}
            onQuizLesson={(lessonKey, modFilter) =>
              launchQuiz("identification", modFilter, "all", null, lessonKey)
            }
            onDrillList={(listId) =>
              launchQuiz("enumeration", "all", "all", listId, "all")
            }
            onNavigateUniversal={() => setView("universal")}
          />
        ) : view === "universal" ? (
          <UniversalListView
            deck={activeDeck}
            onAddTerm={handleAddTerm}
            onToggleStar={handleToggleStar}
            onDeleteTerm={handleDeleteTerm}
            onResetMastery={handleResetMastery}
            onStartQuizFromFiltered={(mod, cat, lessonKey) =>
              launchQuiz("identification", mod, cat, null, lessonKey || "all")
            }
          />
        ) : view === "enumerations" ? (
          <EnumerationsView
            deck={activeDeck}
            onDrillList={(listId) => launchQuiz("enumeration", "all", "all", listId, "all")}
            onAddList={handleAddList}
          />
        ) : (
          <QuizStudioView
            deck={activeDeck}
            initialMode={quizInitialMode}
            initialModuleFilter={quizModuleFilter}
            initialLessonFilter={quizLessonFilter}
            initialCategoryFilter={quizCategoryFilter}
            initialListId={quizListId}
            onRecordTermResult={handleRecordTermResult}
            onRecordListResult={handleRecordListResult}
            onNavigateUniversal={() => setView("universal")}
          />
        )}
      </main>
    </div>
  );
}

import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  Star,
  Trash2,
  RotateCcw,
  Play,
  ChevronDown,
  ChevronRight,
  Layers,
  List,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import type {
  MasteryLevel,
  StudyDeck,
  StudyTerm,
  TermCategory,
} from "../types/study";
import {
  CATEGORY_LABELS,
  exportDeckAsCsv,
  exportDeckAsMarkdown,
} from "../utils/export";
import {
  collectLessonOptions,
  getTermLessonMeta,
  groupByLesson,
} from "../utils/lessons";

interface UniversalListViewProps {
  deck: StudyDeck;
  onAddTerm: (term: Omit<StudyTerm, "id" | "mastery" | "correctCount" | "attemptCount">) => void;
  onToggleStar: (termId: string) => void;
  onDeleteTerm: (termId: string) => void;
  onResetMastery: () => void;
  onStartQuizFromFiltered: (
    moduleFilter: string,
    categoryFilter: string,
    lessonFilter?: string
  ) => void;
}

const MASTERY_LABELS: Record<MasteryLevel, string> = {
  unstudied: "Unstudied",
  learning: "Learning",
  mastered: "Mastered",
};

export const UniversalListView: React.FC<UniversalListViewProps> = ({
  deck,
  onAddTerm,
  onToggleStar,
  onDeleteTerm,
  onResetMastery,
  onStartQuizFromFiltered,
}) => {
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [lessonFilter, setLessonFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [masteryFilter, setMasteryFilter] = useState<string>("all");
  const [starredOnly, setStarredOnly] = useState(false);
  const [groupByLessons, setGroupByLessons] = useState<boolean>(true);
  const [collapsedLessons, setCollapsedLessons] = useState<Record<string, boolean>>({});

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTerm, setNewTerm] = useState("");
  const [newCategory, setNewCategory] = useState<TermCategory>("term");
  const [newModule, setNewModule] = useState(deck.modulesFound[0] || "Module 3");
  const [newLesson, setNewLesson] = useState("");
  const [newDefinition, setNewDefinition] = useState("");
  const [newListGroup, setNewListGroup] = useState("");

  const [confirmReset, setConfirmReset] = useState(false);

  const counts = useMemo(() => {
    const byCategory = { person: 0, event: 0, term: 0, list_item: 0 };
    let mastered = 0;
    for (const t of deck.terms) {
      byCategory[t.category] = (byCategory[t.category] || 0) + 1;
      if (t.mastery === "mastered") mastered++;
    }
    return { total: deck.terms.length, byCategory, mastered };
  }, [deck.terms]);

  const moduleOptions = useMemo(() => {
    const set = new Set<string>(deck.modulesFound);
    deck.terms.forEach((t) => set.add(t.module));
    return Array.from(set);
  }, [deck.modulesFound, deck.terms]);

  const lessonOptions = useMemo(
    () => collectLessonOptions(deck.terms, [], moduleFilter),
    [deck.terms, moduleFilter]
  );

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deck.terms.filter((t) => {
      if (moduleFilter !== "all" && t.module !== moduleFilter) return false;
      if (lessonFilter !== "all" && getTermLessonMeta(t).key !== lessonFilter) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
      if (masteryFilter !== "all" && t.mastery !== masteryFilter) return false;
      if (starredOnly && !t.starred) return false;
      if (!q) return true;
      const lessonLabel = getTermLessonMeta(t).fullLabel.toLowerCase();
      return (
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        (t.listGroup || "").toLowerCase().includes(q) ||
        t.module.toLowerCase().includes(q) ||
        lessonLabel.includes(q)
      );
    });
  }, [deck.terms, search, moduleFilter, lessonFilter, categoryFilter, masteryFilter, starredOnly]);

  const lessonGroups = useMemo(
    () => groupByLesson(filteredTerms, getTermLessonMeta),
    [filteredTerms]
  );

  const handleModuleChange = (nextModule: string) => {
    setModuleFilter(nextModule);
    if (lessonFilter !== "all") {
      const stillValid = collectLessonOptions(deck.terms, [], nextModule).some(
        (opt) => opt.key === lessonFilter
      );
      if (!stillValid) setLessonFilter("all");
    }
  };

  const toggleLessonCollapsed = (key: string) => {
    setCollapsedLessons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleExpandAll = () => setCollapsedLessons({});

  const handleCollapseAll = () => {
    const next: Record<string, boolean> = {};
    lessonGroups.forEach((g) => {
      next[g.meta.key] = true;
    });
    setCollapsedLessons(next);
  };

  const jumpToLesson = (currentKey: string, targetKey: string) => {
    setCollapsedLessons((prev) => ({
      ...prev,
      [currentKey]: true,
      [targetKey]: false,
    }));
    requestAnimationFrame(() => {
      document
        .getElementById(`lesson-section-${targetKey}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleCreateTerm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTerm.trim() || !newDefinition.trim()) return;
    onAddTerm({
      term: newTerm.trim(),
      category: newCategory,
      module: newModule.trim() || "Module 3",
      lesson: newLesson.trim() || undefined,
      definition: newDefinition.trim(),
      listGroup: newListGroup.trim() || undefined,
      clue: newDefinition.trim(),
    });
    setNewTerm("");
    setNewLesson("");
    setNewDefinition("");
    setNewListGroup("");
    setShowAddForm(false);
  };

  const renderRows = (items: StudyTerm[]) =>
    items.map((item, idx) => (
      <tr
        key={item.id}
        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors align-top"
      >
        <td className="py-3.5 px-4 text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500">
          {String(idx + 1).padStart(2, "0")}
        </td>
        <td className="py-3.5 px-4">
          <div className="font-semibold text-slate-900 dark:text-slate-100">{item.term}</div>
          {item.listGroup && (
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              List: {item.listGroup}
            </div>
          )}
          {item.sourceExcerpt && (
            <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 font-mono">
              {item.sourceExcerpt}
            </div>
          )}
        </td>
        <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
          {item.definition}
        </td>
        <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">
          <div>
            <span>{item.module}</span>
            <span aria-hidden="true"> · </span>
            <span>{CATEGORY_LABELS[item.category]}</span>
          </div>
          {!groupByLessons && (
            <div className="text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-[11rem]">
              {getTermLessonMeta(item).lessonTitle}
            </div>
          )}
          <div
            className={`mt-1 font-medium ${
              item.mastery === "mastered"
                ? "text-emerald-700 dark:text-emerald-400"
                : item.mastery === "learning"
                ? "text-amber-700 dark:text-amber-400"
                : "text-slate-400 dark:text-slate-500"
            }`}
          >
            {MASTERY_LABELS[item.mastery]}
            {item.attemptCount > 0 && (
              <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500 font-normal">
                {" "}
                ({item.correctCount}/{item.attemptCount})
              </span>
            )}
          </div>
        </td>
        <td className="py-3.5 px-4 text-right">
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => onToggleStar(item.id)}
              aria-label={item.starred ? "Unstar term" : "Star term"}
              className="p-1.5 rounded text-slate-400 dark:text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              <Star
                className={`w-4 h-4 ${
                  item.starred ? "fill-amber-500 text-amber-500" : ""
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => onDeleteTerm(item.id)}
              aria-label={`Remove ${item.term}`}
              className="p-1.5 rounded text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      </tr>
    ));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Summary Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Universal Directory · {deck.scopeSummary}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            {deck.deckTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums pt-1">
            <span>{counts.total} total items</span>
            <span aria-hidden="true">·</span>
            <span>{counts.byCategory.person} human names</span>
            <span aria-hidden="true">·</span>
            <span>{counts.byCategory.event} events</span>
            <span aria-hidden="true">·</span>
            <span>{counts.byCategory.term} defined terms</span>
            <span aria-hidden="true">·</span>
            <span>{counts.byCategory.list_item} list items</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
              {counts.mastered}/{counts.total} mastered
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Term</span>
          </button>

          <button
            type="button"
            onClick={() => exportDeckAsCsv(deck)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

          <button
            type="button"
            onClick={() => exportDeckAsMarkdown(deck)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Study Sheet</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onStartQuizFromFiltered(moduleFilter, categoryFilter, lessonFilter)
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Quiz Filtered ({filteredTerms.length})</span>
          </button>
        </div>
      </div>

      {/* Optional Add Term Drawer */}
      {showAddForm && (
        <form
          onSubmit={handleCreateTerm}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Add Entry to Universal List
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Term, Name, Event, or List Item
              </label>
              <input
                type="text"
                required
                value={newTerm}
                onChange={(e) => setNewTerm(e.target.value)}
                placeholder="e.g., Treaty of Westphalia"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as TermCategory)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="person">Human Name</option>
                <option value="event">Event</option>
                <option value="term">Defined Term</option>
                <option value="list_item">List Item</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Module
              </label>
              <input
                type="text"
                value={newModule}
                onChange={(e) => setNewModule(e.target.value)}
                placeholder="Module 3"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Lesson (Optional)
              </label>
              <input
                type="text"
                value={newLesson}
                onChange={(e) => setNewLesson(e.target.value)}
                placeholder="Lesson 1"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Meaning / Definition / Role
              </label>
              <input
                type="text"
                required
                value={newDefinition}
                onChange={(e) => setNewDefinition(e.target.value)}
                placeholder="Concise meaning or historical significance..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Parent List Title (Optional)
              </label>
              <input
                type="text"
                value={newListGroup}
                onChange={(e) => setNewListGroup(e.target.value)}
                placeholder="If part of an enumeration list"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
            >
              Save to Universal List
            </button>
          </div>
        </form>
      )}

      {/* Search & Segmented Filters */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search any human name, event, definition, lesson, or list text..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by module"
              value={moduleFilter}
              onChange={(e) => handleModuleChange(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Modules</option>
              {moduleOptions.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by lesson"
              value={lessonFilter}
              onChange={(e) => setLessonFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[230px] truncate focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Lessons ({lessonOptions.length})</option>
              {lessonOptions.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {moduleFilter === "all" ? opt.fullLabel : opt.lessonTitle}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by mastery"
              value={masteryFilter}
              onChange={(e) => setMasteryFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Mastery</option>
              <option value="unstudied">Unstudied</option>
              <option value="learning">Learning</option>
              <option value="mastered">Mastered</option>
            </select>

            <button
              type="button"
              onClick={() => setStarredOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                starredOnly
                  ? "border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${starredOnly ? "fill-amber-500 text-amber-500" : ""}`} />
              <span>Starred</span>
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetMastery();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-2 text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/60 whitespace-nowrap shrink-0"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-2 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progress</span>
              </button>
            )}
          </div>
        </div>

        {/* Category segmented buttons + Group by Lesson toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
            {[
              { id: "all", label: `All (${counts.total})` },
              { id: "person", label: `Human Names (${counts.byCategory.person})` },
              { id: "event", label: `Events (${counts.byCategory.event})` },
              { id: "term", label: `Defined Terms (${counts.byCategory.term})` },
              { id: "list_item", label: `List Items (${counts.byCategory.list_item})` },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat.id
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {groupByLessons && lessonGroups.length > 1 && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mr-1">
                <button
                  type="button"
                  onClick={handleExpandAll}
                  className="hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                >
                  Expand all
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleCollapseAll}
                  className="hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                >
                  Collapse all
                </button>
              </div>
            )}

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setGroupByLessons(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  groupByLessons
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Group by Lesson</span>
              </button>
              <button
                type="button"
                onClick={() => setGroupByLessons(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !groupByLessons
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Flat List</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Universal Terms Content */}
      {filteredTerms.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No terms match the active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setModuleFilter("all");
              setLessonFilter("all");
              setCategoryFilter("all");
              setMasteryFilter("all");
              setStarredOnly(false);
            }}
            className="mt-2 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : groupByLessons ? (
        <div className="space-y-4">
          {lessonGroups.map((group, groupIdx) => {
            const isCollapsed = Boolean(collapsedLessons[group.meta.key]);
            const masteredInGroup = group.items.filter(
              (t) => t.mastery === "mastered"
            ).length;
            const prevGroup = groupIdx > 0 ? lessonGroups[groupIdx - 1] : null;
            const nextGroup =
              groupIdx + 1 < lessonGroups.length ? lessonGroups[groupIdx + 1] : null;

            return (
              <section
                key={group.meta.key}
                id={`lesson-section-${group.meta.key}`}
                className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="px-4 sm:px-5 py-3.5 bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLessonCollapsed(group.meta.key)}
                    aria-expanded={!isCollapsed}
                    className="flex items-center gap-2.5 text-left min-w-0 flex-1 group"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                        {group.meta.fullLabel}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                        <span>{group.items.length} {group.items.length === 1 ? "item" : "items"}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {masteredInGroup}/{group.items.length} mastered
                        </span>
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onStartQuizFromFiltered(
                        group.meta.module,
                        categoryFilter,
                        group.meta.key
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3 h-3" />
                    <span>Quiz Lesson</span>
                  </button>
                </div>

                {!isCollapsed && (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900 text-xs font-medium text-slate-500 dark:text-slate-400">
                            <th className="py-2.5 px-4 w-12 font-mono">#</th>
                            <th className="py-2.5 px-4 w-64">Term / Name / Event</th>
                            <th className="py-2.5 px-4">Meaning &amp; Context</th>
                            <th className="py-2.5 px-4 w-44">Module &amp; Type</th>
                            <th className="py-2.5 px-4 w-28 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                          {renderRows(group.items)}
                        </tbody>
                      </table>
                    </div>

                    <div className="px-4 sm:px-5 py-3 bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {prevGroup ? (
                          <button
                            type="button"
                            onClick={() => jumpToLesson(group.meta.key, prevGroup.meta.key)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 max-w-xs truncate"
                          >
                            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">Back: {prevGroup.meta.lessonTitle}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                          >
                            <ArrowUp className="w-3.5 h-3.5 shrink-0" />
                            <span>Back to Top</span>
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onStartQuizFromFiltered(
                              group.meta.module,
                              categoryFilter,
                              group.meta.key
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Play className="w-3 h-3" />
                          <span>Quiz Lesson</span>
                        </button>

                        {nextGroup && (
                          <button
                            type="button"
                            onClick={() => jumpToLesson(group.meta.key, nextGroup.meta.key)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 max-w-xs truncate"
                          >
                            <span className="truncate">Next Lesson: {nextGroup.meta.lessonTitle}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 w-12 font-mono">#</th>
                  <th className="py-3 px-4 w-64">Term / Name / Event</th>
                  <th className="py-3 px-4">Meaning &amp; Context</th>
                  <th className="py-3 px-4 w-44">Module &amp; Type</th>
                  <th className="py-3 px-4 w-28 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {renderRows(filteredTerms)}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

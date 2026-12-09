import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  List,
  Play,
  Plus,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import type { EnumerationList, StudyDeck } from "../types/study";
import {
  collectLessonOptions,
  getListLessonMeta,
  groupByLesson,
} from "../utils/lessons";

interface EnumerationsViewProps {
  deck: StudyDeck;
  onDrillList: (listId: string) => void;
  onAddList: (list: Omit<EnumerationList, "id" | "mastery" | "correctCount" | "attemptCount">) => void;
}

export const EnumerationsView: React.FC<EnumerationsViewProps> = ({
  deck,
  onDrillList,
  onAddList,
}) => {
  const [moduleFilter, setModuleFilter] = useState("all");
  const [lessonFilter, setLessonFilter] = useState("all");
  const [groupByLessons, setGroupByLessons] = useState(true);
  const [collapsedLessons, setCollapsedLessons] = useState<Record<string, boolean>>({});
  const [maskedIds, setMaskedIds] = useState<Record<string, boolean>>({});
  const [maskAll, setMaskAll] = useState(false);

  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [moduleName, setModuleName] = useState(deck.modulesFound[0] || "Module 3");
  const [lessonName, setLessonName] = useState("");
  const [ordered, setOrdered] = useState(false);
  const [context, setContext] = useState("");
  const [itemsText, setItemsText] = useState("");

  const moduleOptions = useMemo(() => {
    const set = new Set<string>(deck.modulesFound);
    deck.enumerationLists.forEach((l) => set.add(l.module));
    return Array.from(set);
  }, [deck.modulesFound, deck.enumerationLists]);

  const lessonOptions = useMemo(
    () => collectLessonOptions([], deck.enumerationLists, moduleFilter),
    [deck.enumerationLists, moduleFilter]
  );

  const filteredLists = useMemo(() => {
    return deck.enumerationLists.filter((l) => {
      if (moduleFilter !== "all" && l.module !== moduleFilter) return false;
      if (lessonFilter !== "all" && getListLessonMeta(l).key !== lessonFilter) return false;
      return true;
    });
  }, [deck.enumerationLists, moduleFilter, lessonFilter]);

  const lessonGroups = useMemo(
    () => groupByLesson(filteredLists, getListLessonMeta),
    [filteredLists]
  );

  const handleModuleChange = (nextModule: string) => {
    setModuleFilter(nextModule);
    if (lessonFilter !== "all") {
      const stillValid = collectLessonOptions([], deck.enumerationLists, nextModule).some(
        (opt) => opt.key === lessonFilter
      );
      if (!stillValid) setLessonFilter("all");
    }
  };

  const jumpToLesson = (currentKey: string, targetKey: string) => {
    setCollapsedLessons((prev) => ({
      ...prev,
      [currentKey]: true,
      [targetKey]: false,
    }));
    requestAnimationFrame(() => {
      document
        .getElementById(`enum-lesson-${targetKey}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleToggleAllMask = () => {
    const next = !maskAll;
    setMaskAll(next);
    const map: Record<string, boolean> = {};
    deck.enumerationLists.forEach((l) => {
      map[l.id] = next;
    });
    setMaskedIds(map);
  };

  const handleSubmitList = (e: React.FormEvent) => {
    e.preventDefault();
    const items = itemsText
      .split("\n")
      .map((line) => line.replace(/^[-*\d.)\s]+/, "").trim())
      .filter(Boolean);
    if (!title.trim() || items.length === 0) return;

    onAddList({
      title: title.trim(),
      module: moduleName.trim() || "Module 3",
      lesson: lessonName.trim() || undefined,
      ordered,
      items,
      context: context.trim(),
    });
    setTitle("");
    setLessonName("");
    setContext("");
    setItemsText("");
    setShowAdd(false);
  };

  const renderListCard = (list: EnumerationList) => {
    const isMasked = Boolean(maskedIds[list.id]);
    const lessonMeta = getListLessonMeta(list);

    return (
      <article
        key={list.id}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {list.module}
              {!groupByLessons ? ` · ${lessonMeta.lessonTitle}` : ""} · {list.items.length}{" "}
              items · {list.ordered ? "Sequential order" : "Any order"}
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {list.title}
            </h2>
            {list.context && (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {list.context}
              </p>
            )}
          </div>

          <ol className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
            {list.items.map((item, idx) => (
              <li
                key={`${list.id}-${idx}`}
                className="py-2.5 flex items-baseline gap-3 text-sm"
              >
                <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500 w-5 shrink-0">
                  {list.ordered ? `${idx + 1}.` : "•"}
                </span>
                <span
                  className={`transition-all ${
                    isMasked
                      ? "bg-slate-200 dark:bg-slate-700 text-transparent rounded select-none px-1.5"
                      : "text-slate-800 dark:text-slate-200 font-medium"
                  }`}
                >
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() =>
              setMaskedIds((prev) => ({
                ...prev,
                [list.id]: !prev[list.id],
              }))
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
          >
            {isMasked ? (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Reveal Items</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide to Test</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onDrillList(list.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Drill List</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Structured Lists · {deck.deckTitle}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Enumeration Lists
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Every numbered, bulleted, and grouped list extracted from the text. Mask items to rehearse visually or launch an Enumeration Drill.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleAllMask}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {maskAll ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{maskAll ? "Reveal All Items" : "Mask All Items"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAdd((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add List</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => handleModuleChange("all")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                moduleFilter === "all"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              All Modules ({deck.enumerationLists.length})
            </button>
            {moduleOptions.map((mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => handleModuleChange(mod)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  moduleFilter === mod
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {mod}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter enumeration lists by lesson"
            value={lessonFilter}
            onChange={(e) => setLessonFilter(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[240px] truncate focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="all">All Lessons ({lessonOptions.length})</option>
            {lessonOptions.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {moduleFilter === "all" ? opt.fullLabel : opt.lessonTitle}
              </option>
            ))}
          </select>
        </div>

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
            <span>All Lists</span>
          </button>
        </div>
      </div>

      {showAdd && (
        <form
          onSubmit={handleSubmitList}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Add Enumeration List
            </h2>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                List Title / Prompt
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Four Causes of the Great Depression"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Module
              </label>
              <input
                type="text"
                value={moduleName}
                onChange={(e) => setModuleName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Lesson (Optional)
              </label>
              <input
                type="text"
                value={lessonName}
                onChange={(e) => setLessonName(e.target.value)}
                placeholder="Lesson 1"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Items (one per line)
            </label>
            <textarea
              required
              rows={4}
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              placeholder={"Item 1\nItem 2\nItem 3"}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={ordered}
                onChange={(e) => setOrdered(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-700 text-blue-700 focus:ring-blue-600"
              />
              <span>Require exact sequence order when quizzing</span>
            </label>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0"
            >
              Save List
            </button>
          </div>
        </form>
      )}

      {filteredLists.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No enumeration lists found for this selection.
          </p>
        </div>
      ) : groupByLessons ? (
        <div className="space-y-8">
          {lessonGroups.map((group, groupIdx) => {
            const isCollapsed = Boolean(collapsedLessons[group.meta.key]);
            const prevGroup = groupIdx > 0 ? lessonGroups[groupIdx - 1] : null;
            const nextGroup =
              groupIdx + 1 < lessonGroups.length ? lessonGroups[groupIdx + 1] : null;

            return (
              <section
                key={group.meta.key}
                id={`enum-lesson-${group.meta.key}`}
                className="scroll-mt-20 space-y-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedLessons((prev) => ({
                      ...prev,
                      [group.meta.key]: !prev[group.meta.key],
                    }))
                  }
                  aria-expanded={!isCollapsed}
                  className="w-full flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2.5 text-left group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                    )}
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                      {group.meta.fullLabel}
                    </h2>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {group.items.length} {group.items.length === 1 ? "list" : "lists"}
                  </span>
                </button>

                {!isCollapsed && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {group.items.map(renderListCard)}
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      {prevGroup ? (
                        <button
                          type="button"
                          onClick={() => jumpToLesson(group.meta.key, prevGroup.meta.key)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 max-w-xs truncate"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Back: {prevGroup.meta.lessonTitle}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          <ArrowUp className="w-3.5 h-3.5 shrink-0" />
                          <span>Back to Top</span>
                        </button>
                      )}

                      {nextGroup && (
                        <button
                          type="button"
                          onClick={() => jumpToLesson(group.meta.key, nextGroup.meta.key)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 max-w-xs truncate"
                        >
                          <span className="truncate">Next Lesson: {nextGroup.meta.lessonTitle}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLists.map(renderListCard)}
        </div>
      )}
    </div>
  );
};

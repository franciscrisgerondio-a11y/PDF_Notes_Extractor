export type TermCategory = "person" | "event" | "term" | "list_item";

export type MasteryLevel = "unstudied" | "learning" | "mastered";

export interface StudyTerm {
  id: string;
  term: string;
  category: TermCategory;
  module: string;
  lesson?: string;
  definition: string;
  listGroup?: string;
  clue: string;
  aliases?: string[];
  sourceExcerpt?: string;
  mastery: MasteryLevel;
  correctCount: number;
  attemptCount: number;
  starred?: boolean;
}

export interface EnumerationList {
  id: string;
  title: string;
  module: string;
  lesson?: string;
  ordered: boolean;
  items: string[];
  context: string;
  mastery: MasteryLevel;
  correctCount: number;
  attemptCount: number;
}

export interface StudyDeck {
  id: string;
  deckTitle: string;
  scopeSummary: string;
  sourceFileName: string;
  createdAt: string;
  isSample?: boolean;
  modulesFound: string[];
  terms: StudyTerm[];
  enumerationLists: EnumerationList[];
}

export type AppView = "ingest" | "study" | "universal" | "enumerations" | "quiz";

export type QuizMode =
  | "identification"
  | "enumeration"
  | "multiple_choice"
  | "matching"
  | "flashcards";

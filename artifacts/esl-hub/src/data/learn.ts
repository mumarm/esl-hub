import data from "./learn.json";

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  example?: string;
  level: string;
  category: string;
  section: string;
}

export interface LearnType {
  name: string;
  slug: string;
  count: string;
  color: string;
  desc: string;
}

const typed = data as { flashcards: Flashcard[]; types: LearnType[] };

export const FLASHCARDS: Flashcard[] = typed.flashcards;
export const LEARN_TYPES: LearnType[] = typed.types;

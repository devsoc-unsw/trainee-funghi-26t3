import type { ObjectId } from "mongodb";

export interface Topic {
  title: string;
  icon?: string;
  description?: string;
  colour?: string;
}

export interface Flashcard {
  _id?: ObjectId;
  question: string;
  answer: string;
}

export interface FlashcardSet extends Topic {
  _id?: ObjectId;
  flashcardIds: ObjectId[];
}
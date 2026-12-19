import type { LucideIcon } from 'lucide-react';

export interface Topic {
  title: string;
  icon?: LucideIcon;
  description?: string;
  colour?: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}
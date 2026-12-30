import type { Flashcard, FlashcardSet, Topic } from "../shared/types";

const SERVER_URL = "http://localhost:3000";

// Helper function for all the other functions here
async function fetchData(url: string, method = "GET", body: object | null = null) {
  const options: RequestInit = { method };

  if (body !== null) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  
  const response = await fetch(`${SERVER_URL}${url}`, options);
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

/**
 * Get all flashcard sets
 */
export async function getAllFlashcardSets(): Promise<FlashcardSet[]> {
  return fetchData("/flashcard-sets");
}

/**
 * Add a flashcard set
 */
export function addFlashcardSet(topic: Topic): Promise<void> {
  return fetchData("/flashcard-sets", "POST", { topic });
}

/**
 * Get a single flashcard set
 */
export async function getFlashcardSet(setIndex: number): Promise<FlashcardSet> {
  return fetchData(`/flashcard-sets/${setIndex}`);
}

/**
 * Update a flashcard set
 */
export function updateFlashcardSet(setIndex: number, topic: Topic): Promise<void> {
  return fetchData(`/flashcard-sets/${setIndex}`, "PUT", { topic });
}

/**
 * Remove a flashcard set
 */
export function removeFlashcardSet(setIndex: number): Promise<void> {
  return fetchData(`/flashcard-sets/${setIndex}`, "DELETE");
}

/**
 * Get all flashcards of a flashcard set
 */
export function getAllFlashcards(setIndex: number): Promise<Flashcard[]> {
  return fetchData(`/flashcard-sets/${setIndex}/flashcards`);
}

/**
 * Add a flashcard to a flashcard set
 */
export function addFlashcard(setIndex: number, card: Flashcard): Promise<void> {
  return fetchData(`/flashcard-sets/${setIndex}/flashcards`, "POST", { card });
}

/**
 * Get a single flashcards of a flashcard set
 */
export function getFlashcard(setIndex: number, cardIndex: number): Promise<Flashcard> {
  return fetchData(`/flashcard-sets/${setIndex}/flashcards/${cardIndex}`);
}

/**
 * Update a flashcard of a flashcard set
 */
export function updateFlashcard(setIndex: number, cardIndex: number, card: Flashcard): Promise<void> {
  return fetchData(`/flashcard-sets/${setIndex}/flashcards/${cardIndex}`, "PUT", { card });
}

/**
 * Remove a flashcard of a flashcard set
 */
export function removeFlashcard(setIndex: number, cardIndex: number): Promise<void> {
  return fetchData(`/flashcard-sets/${setIndex}/flashcards/${cardIndex}`, "DELETE");
}

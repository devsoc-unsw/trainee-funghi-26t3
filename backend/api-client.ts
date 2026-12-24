import type { Flashcard, FlashcardSet } from "../shared/types";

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
export function addFlashcardSet(set: FlashcardSet): Promise<void> {
  return fetchData("/flashcard-sets", "POST", { set });
}

/**
 * Get a single flashcard set
 */
export async function getFlashcardSet(setId: number): Promise<FlashcardSet> {
  return fetchData(`/flashcard-sets/${setId}`);
}

/**
 * Update a flashcard set
 */
export function updateFlashcardSet(setId: number, set: FlashcardSet): Promise<void> {
  return fetchData(`/flashcard-sets/${setId}`, "PUT", { set });
}

/**
 * Remove a flashcard set
 */
export function removeFlashcardSet(setId: number): Promise<void> {
  return fetchData(`/flashcard-sets/${setId}`, "DELETE");
}

/**
 * Get all flashcards of a flashcard set
 */
export function getAllFlashcards(setId: number): Promise<Flashcard[]> {
  return fetchData(`/flashcard-sets/${setId}/flashcards`);
}

/**
 * Add a flashcard to a flashcard set
 */
export function addFlashcard(setId: number, card: Flashcard): Promise<void> {
  return fetchData(`/flashcard-sets/${setId}/flashcards`, "POST", { card });
}

/**
 * Get a single flashcards of a flashcard set
 */
export function getFlashcard(setId: number, cardId: number): Promise<Flashcard> {
  return fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`);
}

/**
 * Update a flashcard of a flashcard set
 */
export function updateFlashcard(setId: number, cardId: number, card: Flashcard): Promise<void> {
  return fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`, "PUT", { card });
}

/**
 * Remove a flashcard of a flashcard set
 */
export function removeFlashcard(setId: number, cardId: number): Promise<void> {
  return fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`, "DELETE");
}

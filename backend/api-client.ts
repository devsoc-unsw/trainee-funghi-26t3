import { Flashcard, FlashcardSet } from "../shared/types";

const SERVER_URL = "http://localhost:3000";

// Helper function for all the other functions here
async function fetchData(url: string, method = "GET", body: object | null = null) {
  const options: RequestInit = { method };

  if (method === "POST" || method === "PUT") {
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
export async function getAllFlashcardSets() {
  return await fetchData("/flashcard-sets");
}

/**
 * Add a flashcard set
 */
export async function addFlashcardSet(set: FlashcardSet) {
  await fetchData("/flashcard-sets", "POST", { set });
}

/**
 * Get a single flashcard set
 */
export async function getFlashcardSet(setId: number) {
  return await fetchData(`/flashcard-sets/${setId}`);
}

/**
 * Update a flashcard set
 */
export async function updateFlashcardSet(setId: number, set: FlashcardSet) {
  await fetchData(`/flashcard-sets/${setId}`, "PUT", { set });
}

/**
 * Remove a flashcard set
 */
export async function removeFlashcardSet(setId: number) {
  await fetchData(`/flashcard-sets/${setId}`, "DELETE");
}

/**
 * Get all flashcards of a flashcard set
 */
export async function getAllFlashcards(setId: number) {
  return await fetchData(`/flashcard-sets/${setId}/flashcards`);
}

/**
 * Add a flashcard to a flashcard set
 */
export async function addFlashcard(setId: number, card: Flashcard) {
  await fetchData(`/flashcard-sets/${setId}/flashcards`, "POST", { card });
}

/**
 * Get a single flashcards of a flashcard set
 */
export async function getFlashcard(setId: number, cardId: number) {
  return await fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`);
}

/**
 * Update a flashcard of a flashcard set
 */
export async function updateFlashcard(setId: number, cardId: number, card: Flashcard) {
  await fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`, "PUT", { card });
}

/**
 * Remove a flashcard of a flashcard set
 */
export async function removeFlashcard(setId: number, cardId: number) {
  await fetchData(`/flashcard-sets/${setId}/flashcards/${cardId}`, "DELETE");
}
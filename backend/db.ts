import { MongoClient, Collection, Db } from "mongodb";
import * as dotenv from "dotenv";
import type { Flashcard, FlashcardSet } from "../shared/types.ts";
import type { FlashcardSetMeta } from "./common/types.ts";

let client: MongoClient;

export let collections: {
  flashcards: Collection<Flashcard | FlashcardSet | FlashcardSetMeta>;
};

export async function connectToDatabase() {
  dotenv.config();

  try {
    client = new MongoClient(process.env.DB_CONN_STRING!);

    await client.connect();

    const db: Db = client.db("unciDB");

    collections = {
      flashcards: db.collection("flashcards"),
    };

    await collections.flashcards.createIndex(
      { flashcardIds: 1 },
      { sparse: true },
      {},
    );
  } catch (error) {
    console.error("Error found when connecting to MongoDB:", error);
  }
}

export async function closeDatabaseConnection() {
  if (client) {
    await client.close();
    console.log("Database connection closed");
  }
}

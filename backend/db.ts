import { MongoClient, Collection, Db } from "mongodb";
import * as dotenv from "dotenv";
import { Flashcard, FlashcardSet } from "../shared/types";
import { FlashcardSetMeta } from "./common/types";

let client: MongoClient;

export let collections: {
  flashcardSets: Collection<Flashcard | FlashcardSet | FlashcardSetMeta>;
};

export async function connectToDatabase() {
  dotenv.config();

  try {
    client = new MongoClient(process.env.DB_CONN_STRING!);

    await client.connect();

    const db: Db = client.db(process.env.DB_NAME);

    collections = {
      flashcardSets: db.collection(process.env.FLASHCARD_SETS_COLLECTION_NAME!),
    };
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

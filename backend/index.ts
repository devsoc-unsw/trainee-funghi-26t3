import express from "express";
import { connectToDatabase } from "./db.ts";
import flashcardSetsRouter from "./routes/flashcardSets.ts";

const app = express();
const port = 3000;

app.use(express.json());

connectToDatabase()
  .then(() => {
    app.use("/flashcard-sets", flashcardSetsRouter);

    app.listen(port, () => {
      console.log(`Server started at http://localhost:${port}`);
    });
  })
  .catch((error: Error) => {
    console.error("Database connection failed", error);
    process.exit();
  });

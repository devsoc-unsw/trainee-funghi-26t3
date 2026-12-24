import express from "express";
import flashcardSetsRouter from "./routes/flashcardSets.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/flashcard-sets", flashcardSetsRouter);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});

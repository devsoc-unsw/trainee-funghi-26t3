import express from "express";
import { getData, setData } from "./storage.js";

const app = express();
const port = 3000;

app.use(express.json());

// Get all flashcard sets
app.get("/flashcard-sets", async (req, res) => {
  const flashcardSets = await getData();

  res.send({ sets: flashcardSets });
});

// Add a flashcard set
app.post("/flashcard-sets", async (req, res) => {
  const { set } = req.body;

  const flashcardSets = await getData();
  flashcardSets.push(set);
  await setData(flashcardSets);

  res.status(200).end();
});

// Get a single flashcard set
app.get("/flashcard-sets/:setId", async (req, res) => {
  const { setId } = req.params;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  }

  res.status(200).send(flashcardSets[setId]);
});

// Update a flashcard set
app.put("/flashcard-sets/:setId", async (req, res) => {
  const { setId } = req.params;
  const { set } = req.body;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  }

  flashcardSets[setId] = set;
  await setData(flashcardSets);

  res.status(200).end();
});

// Remove a flashcard set
app.delete("/flashcard-sets/:setId", async (req, res) => {
  const { setId } = req.params;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  }

  flashcardSets.splice(setId, 1);
  await setData(flashcardSets);

  res.status(200).end();
});

// Get all flashcards of a flashcard set
app.get("/flashcard-sets/:setId/flashcards", async (req, res) => {
  const { setId } = req.params;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  }

  res.status(200).send({ cards: flashcardSets[setId].flashcards });
});

// Add a flashcard to a flashcard set
app.post("/flashcard-sets/:setId/flashcards", async (req, res) => {
  const { setId } = req.params;
  const { card } = req.body;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  }

  flashcardSets[setId].flashcards.push(card);
  await setData(flashcardSets);

  res.status(200).end();
});

// Get a single flashcards of a flashcard set
app.get("/flashcard-sets/:setId/flashcards/:cardId", async (req, res) => {
  const { setId, cardId } = req.params;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  } else if (cardId < 0 || cardId >= flashcardSets[setId].flashcards.length) {
    return res.status(404).send({ error: `Flashcard with index ${cardId} is not found.` });
  }

  res.status(200).send({ card: flashcardSets[setId].flashcards[cardId] });
});

// Update a flashcard of a flashcard set
app.put("/flashcard-sets/:setId/flashcards/:cardId", async (req, res) => {
  const { setId, cardId } = req.params;
  const { card } = req.body;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  } else if (cardId < 0 || cardId >= flashcardSets[setId].flashcards.length) {
    return res.status(404).send({ error: `Flashcard with index ${cardId} is not found.` });
  }

  flashcardSets[setId].flashcards[cardId] = card;
  await setData(flashcardSets);

  res.status(200).end();
});

// Remove a flashcard from a flashcard set
app.delete("/flashcard-sets/:setId/flashcards/:cardId", async (req, res) => {
  const { setId, cardId } = req.params;

  const flashcardSets = await getData();

  if (setId < 0 || setId >= flashcardSets.length) {
    return res.status(404).send({ error: `Flashcard set with index ${setId} is not found.` });
  } else if (cardId < 0 || cardId >= flashcardSets[setId].flashcards.length) {
    return res.status(404).send({ error: `Flashcard with index ${cardId} is not found.` });
  }

  flashcardSets[setId].flashcards.splice(cardId, 1);
  await setData(flashcardSets);

  res.status(200).end();
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

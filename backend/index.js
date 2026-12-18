import express from 'express';
import { getData, setData } from "./helpers.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  
});

// Get all flashcard sets
app.get('/flashcard-sets', (req, res) => {
  const flashcardSets = getData();
  res.send({ sets: flashcardSets });
});

// Add a flashcard set
app.post('/flashcard-sets', (req, res) => {
  const { set } = req.body;

  const flashcardSets = getData();
  flashcardSets.push(set);
  setData(flashcardSets);

  res.status(200);
});

// Get a single flashcard set
app.get('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;

  const flashcardSets = getData();

  res.send(flashcardSets[setId]);
});

// Update a flashcard set
app.put('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;
  const { set } = req.body;

  const flashcardSets = getData();
  flashcardSets[setId] = set;
  setData(flashcardSets);

  res.status(200);
});

// Remove a flashcard set
app.delete('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;

  const flashcardSets = getData();
  flashcardSets.splice(setId, 1);
  setData(flashcardSets);

  res.status(200);
});

// Get all flashcards of a flashcard set
app.get('/flashcard-sets/:setId/flashcards', (req, res) => {
  const { setId } = req.params;

  const flashcardSets = getData();

  res.send({ set: flashcardSets[setId] });
});

// Add a flashcard to a flashcard set
app.post('/flashcard-sets/:setId/flashcards', (req, res) => {
  const { setId } = req.params;
  const { card } = req.body;

  const flashcardSets = getData();
  flashcardSets[setId].push(card);
  setData(flashcardSets);

  res.status(200);
});

// Get a single flashcards of a flashcard set
app.get('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;

  const flashcardSets = getData();

  res.send({ card: flashcardSets[setId][cardId] });
});

// Update a flashcard of a flashcard set
app.put('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;
  const { card } = req.body;

  const flashcardSets = getData();
  flashcardSets[setId][cardId] = card;
  setData(flashcardSets);

  res.status(200);
});

// Remove a flashcard from a flashcard set
app.delete('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;

  const flashcardSets = getData();
  flashcardSets[setId].splice(cardId, 1);
  setData(flashcardSets);

  res.status(200);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

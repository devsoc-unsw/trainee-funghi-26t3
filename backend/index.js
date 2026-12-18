import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  
});

const flashcardSets = [flashcardSet];

const flashcardSet = [
  {
    question: "200 OK",
    answer: "The request succeeded."
  },
  {
    question: "201 Created",
    answer: "A new resource was successfully created (used with POST)."
  },
  {
    question: "400 Bad Request",
    answer: "The server could not understand the request due to invalid syntax."
  },
  {
    question: "404 Not Found",
    answer: "The requested resource could not be found."
  },
  {
    question: "500 Internal Server Error",
    answer: "The server encountered an unexpected condition."
  },
];

// Get all flashcard sets
app.get('/flashcard-sets', (req, res) => {
  res.send({ sets: flashcardSets });
});

// Add a flashcard set
app.post('/flashcard-sets', (req, res) => {
  const { set } = req.body;
  flashcardSets.push(set);

  res.status(200);
});

// Get a single flashcard set
app.get('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;

  res.send(flashcardSets[setId]);
});

// Update a flashcard set
app.put('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;
  const { set } = req.body;

  flashcardSets[setId] = set;

  res.status(200);
});

// Remove a flashcard set
app.delete('/flashcard-sets/:setId', (req, res) => {
  const { setId } = req.params;

  flashcardSets.splice(setId, 1);

  res.status(200);
});

// Get all flashcards of a flashcard set
app.get('/flashcard-sets/:setId/flashcards', (req, res) => {
  const { setId } = req.params;

  res.send({ set: flashcardSets[setId] });
});

// Add a flashcard to a flashcard set
app.post('/flashcard-sets/:setId/flashcards', (req, res) => {
  const { setId } = req.params;
  const { card } = req.body;

  flashcardSets[setId].push(card);

  res.status(200);
});

// Get a single flashcards of a flashcard set
app.get('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;

  res.send({ card: flashcardSets[setId][cardId] });
});

// Update a flashcard of a flashcard set
app.put('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;
  const { card } = req.body;

  flashcardSets[setId][cardId] = card;

  res.status(200);
});

// Remove a flashcard from a flashcard set
app.delete('/flashcard-sets/:setId/flashcards/:cardId', (req, res) => {
  const { setId, cardId } = req.params;

  flashcardSets[setId].splice(cardId, 1);

  res.status(200);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

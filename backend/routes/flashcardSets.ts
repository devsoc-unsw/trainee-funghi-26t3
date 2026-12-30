import { Router } from "express";
import { ObjectId } from "mongodb";
import { collections } from "../db";
import type { Flashcard, FlashcardSet } from "../../shared/types";
import { FlashcardSetMeta } from "../common/types";

const flashcardSetsRouter = Router();

// Get all flashcard sets
flashcardSetsRouter.get("/", async (_req, res) => {
  try {
    const docs = await collections.flashcards.find({
      $or: [{ _id: "metadata" }, { flashcardIds: { $exists: true } }],
    }).toArray();
    const meta = docs.find(
      (doc): doc is FlashcardSetMeta => doc._id === "metadata",
    );
    const order: ObjectId[] = meta?.setOrder || [];

    const sets = order
      .map((id) => docs.find((doc) => doc._id.toString() === id.toString()))
      .filter(Boolean);

    res.status(200).json(sets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get flashcard sets." });
  }
});

// Add a flashcard set
flashcardSetsRouter.post("/", async (req, res) => {
  try {
    const newSet: FlashcardSet = {
      ...req.body.topic,
      flashcardIds: [],
    };

    const { insertedId } = await collections.flashcards.insertOne(newSet);

    await collections.flashcards.updateOne(
      { _id: "metadata" },
      { $push: { setOrder: insertedId } },
      { upsert: true },
    );

    res.status(201).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create new flashcard set." });
  }
});

// Get a single flashcard set
flashcardSetsRouter.get("/:setIndex", async (req, res) => {
  try {
    const setIndex = Number(req.params.setIndex);

    if (setIndex < 0) {
      res.status(400).json({ error: "setIndex should be non-negative" });
    }

    const meta = await collections.flashcards.findOne({ _id: "metadata" });
    const order = (meta as FlashcardSetMeta | null)?.setOrder || [];

    if (setIndex >= order.length) {
      return res.status(400).json({
        error: "setIndex should be less than the number of sets.",
      });
    }

    // 3. Fetch the exact set matching the ObjectId at setIndex
    const targetId = order[setIndex];
    const set = await collections.flashcards.findOne({ _id: targetId });

    if (!set) {
      return res.status(404).json({ error: "Flashcard set not found." });
    }

    return res.status(200).json(set);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to get flashcard set." });
  }
});

// Update a flashcard set
flashcardSetsRouter.put("/:setIndex", async (req, res) => {
  const { setIndex } = req.params;
  const { set } = req.body;

  const flashcardSets = await getData();

  if (setIndex < 0 || setIndex >= flashcardSets.length) {
    return res
      .status(404)
      .send({ error: `Flashcard set with index ${setIndex} is not found.` });
  }

  flashcardSets[setIndex] = set;
  await setData(flashcardSets);

  res.end();
});

// Remove a flashcard set
flashcardSetsRouter.delete("/:setIndex", async (req, res) => {
  const { setIndex } = req.params;

  const flashcardSets = await getData();

  if (setIndex < 0 || setIndex >= flashcardSets.length) {
    return res
      .status(404)
      .send({ error: `Flashcard set with index ${setIndex} is not found.` });
  }

  flashcardSets.splice(setIndex, 1);
  await setData(flashcardSets);

  res.end();
});

// Get all flashcards of a flashcard set
flashcardSetsRouter.get("/:setIndex/flashcards", async (req, res) => {
  const { setIndex } = req.params;

  const flashcardSets = await getData();

  if (setIndex < 0 || setIndex >= flashcardSets.length) {
    return res
      .status(404)
      .send({ error: `Flashcard set with index ${setIndex} is not found.` });
  }

  res.send(flashcardSets[setIndex].flashcards);
});

// Add a flashcard to a flashcard set
flashcardSetsRouter.post("/:setIndex/flashcards", async (req, res) => {
  const { setIndex } = req.params;
  const { card } = req.body;

  const flashcardSets = await getData();

  if (setIndex < 0 || setIndex >= flashcardSets.length) {
    return res
      .status(404)
      .send({ error: `Flashcard set with index ${setIndex} is not found.` });
  }

  flashcardSets[setIndex].flashcards.push(card);
  await setData(flashcardSets);

  res.end();
});

// Get a single flashcards of a flashcard set
flashcardSetsRouter.get(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    const { setIndex, cardIndex } = req.params;

    const flashcardSets = await getData();

    if (setIndex < 0 || setIndex >= flashcardSets.length) {
      return res
        .status(404)
        .send({ error: `Flashcard set with index ${setIndex} is not found.` });
    } else if (
      cardIndex < 0 ||
      cardIndex >= flashcardSets[setIndex].flashcards.length
    ) {
      return res
        .status(404)
        .send({ error: `Flashcard with index ${cardIndex} is not found.` });
    }

    res.send(flashcardSets[setIndex].flashcards[cardIndex]);
  },
);

// Update a flashcard of a flashcard set
flashcardSetsRouter.put(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    const { setIndex, cardIndex } = req.params;
    const { card } = req.body;

    const flashcardSets = await getData();

    if (setIndex < 0 || setIndex >= flashcardSets.length) {
      return res
        .status(404)
        .send({ error: `Flashcard set with index ${setIndex} is not found.` });
    } else if (
      cardIndex < 0 ||
      cardIndex >= flashcardSets[setIndex].flashcards.length
    ) {
      return res
        .status(404)
        .send({ error: `Flashcard with index ${cardIndex} is not found.` });
    }

    flashcardSets[setIndex].flashcards[cardIndex] = card;
    await setData(flashcardSets);

    res.end();
  },
);

// Remove a flashcard from a flashcard set
flashcardSetsRouter.delete(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    const { setIndex, cardIndex } = req.params;

    const flashcardSets = await getData();

    if (setIndex < 0 || setIndex >= flashcardSets.length) {
      return res
        .status(404)
        .send({ error: `Flashcard set with index ${setIndex} is not found.` });
    } else if (
      cardIndex < 0 ||
      cardIndex >= flashcardSets[setIndex].flashcards.length
    ) {
      return res
        .status(404)
        .send({ error: `Flashcard with index ${cardIndex} is not found.` });
    }

    flashcardSets[setIndex].flashcards.splice(cardIndex, 1);
    await setData(flashcardSets);

    res.end();
  },
);

export default flashcardSetsRouter;

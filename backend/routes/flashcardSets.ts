import { Router } from "express";
import type { ObjectId, WithId } from "mongodb";
import { collections } from "../db.ts";
import type { Flashcard, FlashcardSet } from "../../shared/types.ts";
import type { FlashcardSetMeta } from "../common/types.ts";

const flashcardSetsRouter = Router();

// Get all flashcard sets
flashcardSetsRouter.get("/", async (_req, res) => {
  try {
    const docs = await collections.flashcards
      .find({
        $or: [{ _id: "metadata" }, { cardOrder: { $exists: true } }],
      })
      .toArray();

    const meta = docs.find(
      (doc): doc is FlashcardSetMeta => doc._id === "metadata",
    );
    const order: ObjectId[] = meta?.setOrder || [];

    const docMap = new Map(docs.map((doc) => [doc._id.toString(), doc]));
    const sets = order.map((id) => docMap.get(id.toString())).filter(Boolean);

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
      cardOrder: [],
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
      return res
        .status(400)
        .json({ error: "setIndex should be non-negative." });
    }

    const result = await collections.flashcards
      .aggregate([
        { $match: { _id: "metadata" } },
        {
          $project: {
            totalSets: { $size: { $ifNull: ["$setOrder", []] } },
            targetId: { $arrayElemAt: ["$setOrder", setIndex] },
          },
        },
        {
          $lookup: {
            from: collections.flashcards.collectionName,
            localField: "targetId",
            foreignField: "_id",
            as: "set",
          },
        },
      ])
      .toArray();

    const totalSets = result[0]?.totalSets ?? 0;
    if (setIndex >= totalSets) {
      return res.status(400).json({
        error: "setIndex should be less than the number of sets.",
      });
    }

    const set = result[0]?.set?.[0];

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
  try {
    const setIndex = Number(req.params.setIndex);
    const { topic } = req.body;

    if (setIndex < 0) {
      return res.status(400).json({
        error: "setIndex must be a non-negative integer.",
      });
    }

    const meta = await collections.flashcards.findOne<{ targetId?: ObjectId }>(
      { _id: "metadata" },
      {
        projection: {
          _id: 0,
          targetId: { $arrayElemAt: ["$setOrder", setIndex] },
        },
      },
    );

    const targetId = meta?.targetId;
    if (!targetId) {
      return res
        .status(400)
        .json({ error: "setIndex should be less than the number of sets." });
    }

    const result = await collections.flashcards.updateOne(
      { _id: targetId },
      { $set: topic },
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        error: `Flashcard set with index ${setIndex} is not found.`,
      });
    }

    return res.status(200).end();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to update flashcard set." });
  }
});

// Remove a flashcard set
flashcardSetsRouter.delete("/:setIndex", async (req, res) => {
  try {
    const setIndex = Number(req.params.setIndex);

    if (setIndex < 0) {
      return res
        .status(404)
        .json({ error: "setIndex must be a non-negative integer." });
    }

    const meta = await collections.flashcards.findOne<FlashcardSetMeta>({
      _id: "metadata",
    });
    const setOrder: ObjectId[] = meta?.setOrder || [];

    if (setIndex >= setOrder.length) {
      return res
        .status(404)
        .json({ error: "setIndex should be less than the number of sets." });
    }

    const targetSetId = setOrder[setIndex];
    const targetSet = await collections.flashcards.findOne<FlashcardSet>({
      _id: targetSetId,
    });
    const cardIdsToDelete: ObjectId[] = targetSet?.cardOrder || [];

    await Promise.all([
      collections.flashcards.updateOne(
        { _id: "metadata" },
        { $pull: { setOrder: targetSetId } },
      ),
      collections.flashcards.deleteMany({
        _id: { $in: [targetSetId, ...cardIdsToDelete] },
      }),
    ]);

    return res.status(202).end();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to delete flashcard set." });
  }
});

// Get all flashcards of a flashcard set
flashcardSetsRouter.get("/:setIndex/flashcards", async (req, res) => {
  try {
    const setIndex = Number(req.params.setIndex);

    if (setIndex < 0) {
      return res
        .status(404)
        .json({ error: "setIndex must be a non-negative integer." });
    }

    const meta = await collections.flashcards.findOne<FlashcardSetMeta>({
      _id: "metadata",
    });
    const setOrder: ObjectId[] = meta?.setOrder || [];

    if (setIndex >= setOrder.length) {
      return res
        .status(404)
        .json({ error: "setIndex should be less than the number of sets." });
    }

    const targetSet = await collections.flashcards.findOne<FlashcardSet>({
      _id: setOrder[setIndex],
    });

    if (!targetSet) {
      return res
        .status(404)
        .json({ error: `Flashcard set with index ${setIndex} is not found.` });
    }

    const order: ObjectId[] = targetSet.cardOrder || [];
    const docs = await collections.flashcards
      .find<WithId<Flashcard>>({ _id: { $in: order } })
      .toArray();

    const docMap = new Map(docs.map((doc) => [doc._id.toString(), doc]));
    const cards = order.map((id) => docMap.get(id.toString())).filter(Boolean);

    return res.status(200).json(cards);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to get flashcards." });
  }
});

// Add a flashcard to a flashcard set
flashcardSetsRouter.post("/:setIndex/flashcards", async (req, res) => {
  try {
    const setIndex = Number(req.params.setIndex);
    const { card } = req.body;

    if (setIndex < 0) {
      return res
        .status(400)
        .json({ error: "setIndex must be a non-negative integer." });
    }

    const meta = await collections.flashcards.findOne<{ targetId?: ObjectId }>(
      { _id: "metadata" },
      {
        projection: {
          _id: 0,
          targetId: { $arrayElemAt: ["$setOrder", setIndex] },
        },
      },
    );

    const targetId = meta?.targetId;
    if (!targetId) {
      return res
        .status(400)
        .json({ error: "setIndex should be less than the number of sets." });
    }

    const { insertedId } = await collections.flashcards.insertOne(card);

    const updateResult = await collections.flashcards.updateOne(
      { _id: targetId },
      { $push: { cardOrder: insertedId } },
    );

    if (updateResult.matchedCount === 0) {
      await collections.flashcards.deleteOne({ _id: insertedId });
      return res
        .status(404)
        .json({ error: `Flashcard set with index ${setIndex} is not found.` });
    }

    return res.status(201).end();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to add flashcard." });
  }
});

// Get a single flashcard of a flashcard set
flashcardSetsRouter.get(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    try {
      const setIndex = Number(req.params.setIndex);
      const cardIndex = Number(req.params.cardIndex);

      if (setIndex < 0) {
        return res
          .status(400)
          .json({ error: "setIndex must be a non-negative integer." });
      } else if (cardIndex < 0) {
        return res
          .status(400)
          .json({ error: "cardIndex must be a non-negative integer." });
      }

      const meta = await collections.flashcards.findOne<{
        targetSetId?: ObjectId;
      }>(
        { _id: "metadata" },
        {
          projection: {
            _id: 0,
            targetSetId: { $arrayElemAt: ["$setOrder", setIndex] },
          },
        },
      );

      if (!meta?.targetSetId) {
        return res
          .status(400)
          .json({ error: "setIndex should be less than the number of sets." });
      }

      const setDoc = await collections.flashcards.findOne<{
        targetCardId?: ObjectId;
      }>(
        { _id: meta.targetSetId },
        {
          projection: {
            _id: 0,
            targetCardId: { $arrayElemAt: ["$cardOrder", cardIndex] },
          },
        },
      );

      if (!setDoc) {
        return res.status(404).json({
          error: `Flashcard set with index ${setIndex} is not found.`,
        });
      } else if (!setDoc.targetCardId) {
        return res.status(400).json({
          error: "cardIndex should be less than the number of cards.",
        });
      }

      const card = await collections.flashcards.findOne<WithId<Flashcard>>({
        _id: setDoc.targetCardId,
      });

      if (!card) {
        return res
          .status(404)
          .json({ error: `Flashcard with index ${cardIndex} is not found.` });
      }

      return res.status(200).json(card);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to get flashcard." });
    }
  },
);

// Update a flashcard of a flashcard set
flashcardSetsRouter.put(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    try {
      const setIndex = Number(req.params.setIndex);
      const cardIndex = Number(req.params.cardIndex);
      const { card } = req.body;

      if (setIndex < 0) {
        return res
          .status(400)
          .json({ error: "setIndex must be a non-negative integer." });
      } else if (cardIndex < 0) {
        return res
          .status(400)
          .json({ error: "cardIndex must be a non-negative integer." });
      }

      const meta = await collections.flashcards.findOne<{
        targetSetId?: ObjectId;
      }>(
        { _id: "metadata" },
        {
          projection: {
            _id: 0,
            targetSetId: { $arrayElemAt: ["$setOrder", setIndex] },
          },
        },
      );

      if (!meta?.targetSetId) {
        return res
          .status(400)
          .json({ error: "setIndex should be less than the number of sets." });
      }

      const setDoc = await collections.flashcards.findOne<{
        targetCardId?: ObjectId;
      }>(
        { _id: meta.targetSetId },
        {
          projection: {
            _id: 0,
            targetCardId: { $arrayElemAt: ["$cardOrder", cardIndex] },
          },
        },
      );

      if (!setDoc) {
        return res.status(404).json({
          error: `Flashcard set with index ${setIndex} is not found.`,
        });
      } else if (!setDoc.targetCardId) {
        return res.status(400).json({
          error: "cardIndex should be less than the number of cards.",
        });
      }

      const result = await collections.flashcards.updateOne(
        { _id: setDoc.targetCardId },
        { $set: card },
      );

      if (result.matchedCount === 0) {
        return res
          .status(404)
          .json({ error: `Flashcard with index ${cardIndex} is not found.` });
      }

      return res.status(200).end();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to update flashcard." });
    }
  },
);

// Remove a flashcard from a flashcard set
flashcardSetsRouter.delete(
  "/:setIndex/flashcards/:cardIndex",
  async (req, res) => {
    try {
      const setIndex = Number(req.params.setIndex);
      const cardIndex = Number(req.params.cardIndex);

      if (setIndex < 0) {
        return res
          .status(400)
          .json({ error: "setIndex must be a non-negative integer." });
      } else if (cardIndex < 0) {
        return res
          .status(400)
          .json({ error: "cardIndex must be a non-negative integer." });
      }

      // 1. Resolve setIndex to the set's ObjectId
      const meta = await collections.flashcards.findOne<{
        targetSetId?: ObjectId;
      }>(
        { _id: "metadata" },
        {
          projection: {
            _id: 0,
            targetSetId: { $arrayElemAt: ["$setOrder", setIndex] },
          },
        },
      );

      if (!meta?.targetSetId) {
        return res
          .status(400)
          .json({ error: "setIndex should be less than the number of sets." });
      }

      const setDoc = await collections.flashcards.findOne<{
        targetCardId?: ObjectId;
      }>(
        { _id: meta.targetSetId },
        {
          projection: {
            _id: 0,
            targetCardId: { $arrayElemAt: ["$cardOrder", cardIndex] },
          },
        },
      );

      if (!setDoc) {
        return res.status(404).json({
          error: `Flashcard set with index ${setIndex} is not found.`,
        });
      } else if (!setDoc.targetCardId) {
        return res.status(400).json({
          error: "cardIndex should be less than the number of cards.",
        });
      }

      await Promise.all([
        collections.flashcards.updateOne(
          { _id: meta.targetSetId },
          { $pull: { cardOrder: setDoc.targetCardId } },
        ),
        collections.flashcards.deleteOne({ _id: setDoc.targetCardId }),
      ]);

      return res.status(202).end();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to delete flashcard." });
    }
  },
);

export default flashcardSetsRouter;

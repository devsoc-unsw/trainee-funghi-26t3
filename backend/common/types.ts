import { ObjectId } from "mongodb";

export interface FlashcardSetMeta {
  _id: "metadata";
  setOrder: ObjectId[];
}
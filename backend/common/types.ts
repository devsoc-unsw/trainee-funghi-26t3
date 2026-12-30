import { ObjectId } from "mongodb";

export interface FlashcardSetMeta {
  _id: "default";
  setOrder: ObjectId[];
}
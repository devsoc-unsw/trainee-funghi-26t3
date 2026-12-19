This data model is open to change, but I've marked some parts
that should ideally stay the same to avoid code rewrites.
```
FlashcardSets = FlashcardSet[] // keep this pls

FlashcardSet = {
  title: string,
  description: string,
  flashcards: Flashcards[] // keep this field pls
}

Flashcard = {
  question: string,
  answer: string
}
```
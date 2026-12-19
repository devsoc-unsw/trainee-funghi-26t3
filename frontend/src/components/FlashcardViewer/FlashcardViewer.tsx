import { useState, type FormEvent } from 'react';
import type { Flashcard } from '../../common/types';
import styles from './FlashcardViewer.module.css';

interface FlashcardViewerProps {
  cards: Flashcard[];
  title?: string;
}

const FlashcardViewer = ({ cards: initialCards, title }: FlashcardViewerProps) => {
  const [cards, setCards] = useState<Flashcard[]>(initialCards);
  const [isFrontSide, setIsFrontSide] = useState(true);
  const [index, setIndex] = useState(0);

  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  function handleAddCard(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (newQuestion.trim() === '' || newAnswer.trim() === '') {
      return;
    }

    const updatedCards = [
      ...cards,
      { question: newQuestion.trim(), answer: newAnswer.trim() },
    ];

    setCards(updatedCards);
    setIndex(updatedCards.length - 1);
    setIsFrontSide(true);
    setNewQuestion('');
    setNewAnswer('');
  }

  function handleRemoveCard() {
    if (cards.length === 0) {
      return;
    }

    const updatedCards = cards.filter((_, cardIndex) => cardIndex !== index);
    setCards(updatedCards);
    setIndex(Math.max(0, Math.min(index, updatedCards.length - 1)));
    setIsFrontSide(true);
  }

  return (
    <div className={styles.viewer}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}

      {cards.length === 0 ? (
        <div className={styles.flashcard}>
          <p>No flashcards yet. Add one below!</p>
        </div>
      ) : (
        <div
          className={styles.flashcard}
          onClick={() => {
            setIsFrontSide(!isFrontSide);
          }}
        >
          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={(e) => {
              e.stopPropagation();
              setIndex(index === 0 ? cards.length - 1 : index - 1);
              setIsFrontSide(true);
            }}
          >
            {'<'}
          </button>

          <p>
            {isFrontSide ? (
              <strong>{cards[index].question}</strong>
            ) : (
              <em>{cards[index].answer}</em>
            )}
          </p>

          <span className={styles.counter}>
            {index + 1} / {cards.length}
          </span>

          <button
            type='button'
            className={styles.removeBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveCard();
            }}
          >
            Remove Card
          </button>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={(e) => {
              e.stopPropagation();
              setIndex(index === cards.length - 1 ? 0 : index + 1);
              setIsFrontSide(true);
            }}
          >
            {'>'}
          </button>
        </div>
      )}

      <form className={styles.form} onSubmit={handleAddCard}>
        <input
          type='text'
          placeholder='Enter question'
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
        />
        <input
          type='text'
          placeholder='Enter answer'
          value={newAnswer}
          onChange={(e) => setNewAnswer(e.target.value)}
        />
        <button type='submit'>Add Flashcard</button>
      </form>
    </div>
  );
};

export default FlashcardViewer;
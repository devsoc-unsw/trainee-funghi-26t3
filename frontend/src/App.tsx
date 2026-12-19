import { useEffect, useState, type FormEvent } from 'react';
import {
  addFlashcard,
  getAllFlashcardSets,
  getAllFlashcards,
  removeFlashcard,
} from '../../backend/api-client.js';
import './App.css';

interface Flashcard {
  question: string;
  answer: string;
}

interface FlashcardSet {
  title: string;
  description: string;
  flashcards: Flashcard[];
}

type FlashcardSets = FlashcardSet[];

function App() {
  const [sets, setSets] = useState<FlashcardSets>([]);
  const [selectedSetIndex, setSelectedSetIndex] = useState<number>(0);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [isFrontSide, setIsFrontSide] = useState(true);
  const [index, setIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('Loading flashcards...');

  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const activeSet = sets[selectedSetIndex];
  const activeSetId = String(selectedSetIndex);

  // Load flashcard sets on mount
  useEffect(() => {
    let cancelled = false;

    async function loadSets() {
      try {
        const fetchedSets = await getAllFlashcardSets();
        if (cancelled) {
          return;
        }
        const setList: FlashcardSets = Array.isArray(fetchedSets) ? fetchedSets : [];
        setSets(setList);

        if (setList.length === 0) {
          setCards([]);
          setStatusMessage('No flashcard sets yet.');
        }
      } catch (error) {
        if (!cancelled) {
          setStatusMessage(
            error instanceof Error ? error.message : 'Could not load flashcard sets.'
          );
        }
      }
    }

    loadSets();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load flashcards for the selected set
  useEffect(() => {
    if (sets.length === 0) {
      return;
    }

    let cancelled = false;

    async function loadCards() {
      setStatusMessage('Loading flashcards...');
      try {
        const fetchedCards = await getAllFlashcards(activeSetId);
        if (cancelled) {
          return;
        }
        const cardList: Flashcard[] = Array.isArray(fetchedCards)
          ? fetchedCards
          : activeSet?.flashcards ?? [];

        setCards(cardList);
        setIndex(0);
        setIsFrontSide(true);
        setStatusMessage(
          cardList.length === 0 ? 'No flashcards yet. Add one below!' : ''
        );
      } catch (error) {
        if (!cancelled) {
          setStatusMessage(
            error instanceof Error ? error.message : 'Could not load flashcards.'
          );
        }
      }
    }

    loadCards();

    return () => {
      cancelled = true;
    };
  }, [sets.length, activeSetId, activeSet?.flashcards]);

  async function refreshCards(nextIndex?: number) {
    const refreshed = await getAllFlashcards(activeSetId);
    const updatedCards: Flashcard[] = Array.isArray(refreshed) ? refreshed : [];
    setCards(updatedCards);

    if (updatedCards.length === 0) {
      setIndex(0);
      setStatusMessage('No flashcards yet. Add one below!');
    } else {
      const targetIndex =
        typeof nextIndex === 'number'
          ? Math.max(0, Math.min(nextIndex, updatedCards.length - 1))
          : 0;
      setIndex(targetIndex);
      setStatusMessage('');
    }
    setIsFrontSide(true);
  }

  async function handleAddCard(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const question = newQuestion.trim();
    const answer = newAnswer.trim();
    if (question === '' || answer === '') {
      return;
    }

    try {
      await addFlashcard(activeSetId, { question, answer });
      const refreshed = await getAllFlashcards(activeSetId);
      const updatedCards: Flashcard[] = Array.isArray(refreshed)
        ? refreshed
        : [...cards, { question, answer }];

      setCards(updatedCards);
      setIndex(Math.max(0, updatedCards.length - 1));
      setIsFrontSide(true);
      setStatusMessage('');
      setNewQuestion('');
      setNewAnswer('');
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : 'Could not add flashcard.'
      );
    }
  }

  async function handleRemoveCard() {
    if (cards.length === 0) {
      return;
    }

    try {
      await removeFlashcard(activeSetId, index);
      await refreshCards(index);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : 'Could not remove flashcard.'
      );
    }
  }

  return (
    <div>
      {activeSet && (
        <div className='set-header'>
          <h2>{activeSet.title}</h2>
          <p>{activeSet.description}</p>
          {sets.length > 1 && (
            <select
              value={selectedSetIndex}
              onChange={(e) => {
                setSelectedSetIndex(Number(e.target.value));
              }}
            >
              {sets.map((set, idx) => (
                <option key={`${set.title}-${idx}`} value={idx}>
                  {set.title}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {cards.length === 0 ? (
        <div className='flashcard'>
          <p>{statusMessage || 'No flashcards yet. Add one below!'}</p>
        </div>
      ) : (
        <div
          className='flashcard'
          onClick={() => {
            setIsFrontSide(!isFrontSide);
          }}
        >
          <button
            className='arrow left'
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

          <span className='card-counter'>
            {index + 1} / {cards.length}
          </span>

          <button
            type='button'
            className='remove-btn'
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveCard();
            }}
          >
            Remove Card
          </button>

          <button
            className='arrow right'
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

      <form className='create-form' onSubmit={handleAddCard}>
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
}

export default App;
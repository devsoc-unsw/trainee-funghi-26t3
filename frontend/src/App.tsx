import { useState, type FormEvent } from 'react';
import './App.css';

const initialFlashcards = [
  {
    question: 'What colour is the sky',
    answer: 'Blue',
  },
  {
    question: 'What do cows eat',
    answer: 'Grass',
  },
  {
    question: 'Is the sun a planet or a star',
    answer: 'A star',
  },
];

function App() {
  const [cards, setCards] = useState(initialFlashcards);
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

  return (
    <div>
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
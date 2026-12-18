import { useState } from 'react';
import './App.css';

const flashcards = [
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
  const [isFrontSide, setIsFrontSide] = useState(true);
  const [index, setIndex] = useState(0);

  return (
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
          setIndex(index === 0 ? flashcards.length - 1 : index - 1);
          setIsFrontSide(true);
        }}
      >
        {'<'}
      </button>

      <p>
        {isFrontSide ? (
          <strong>{flashcards[index].question}</strong>
        ) : (
          <em>{flashcards[index].answer}</em>
        )}
      </p>

      <span className='card-counter'>
        {index + 1} / {flashcards.length}
      </span>

      <button
        className='arrow right'
        onClick={(e) => {
          e.stopPropagation();
          setIndex(index === flashcards.length - 1 ? 0 : index + 1);
          setIsFrontSide(true);
        }}
      >
        {'>'}
      </button>
    </div>
  );
}

export default App;
import { useState } from 'react';
import './App.css';

function App() {
  const [isFrontSide, setIsFrontSide] = useState(true);
  return (
    <div
      className='flashcard'
      onClick={() => {
        setIsFrontSide(!isFrontSide);
      }}
    >
      <p>
        {isFrontSide ? (
          <strong>what time is it right now</strong>
        ) : (
          <em>18:54 (6:54PM) AEDT</em>
        )}
      </p>
    </div>
  );
}

export default App;

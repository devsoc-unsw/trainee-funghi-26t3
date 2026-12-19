import FlashcardViewer from '../components/FlashcardViewer/FlashcardViewer';
import dummyFlashcards from '../dummy/flashcards';
import styles from './flashcards.module.css';

const Flashcards = () => {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Flashcards</h1>
      </header>
      <main className={styles.main}>
        <FlashcardViewer cards={dummyFlashcards} title='Example deck' />
      </main>
    </div>
  );
};

export default Flashcards;
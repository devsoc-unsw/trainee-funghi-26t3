import type { Topic } from '../../common/types';
import styles from './DeckCard.module.css';

interface DeckCardProps {
  topic: Topic;
  name: string;
  rusty: number;
  studied: number;
}

const DeckCard = ({ topic, name, rusty, studied }: DeckCardProps) => {
  return (
    <li className={styles.deckCard}>
      <h3 className={styles.topicTitle}>
        {topic.title} <span className={styles.name}>{name}</span>
      </h3>
      <p>
        {rusty} rusty, {studied} studied
      </p>
    </li>
  );
};

export default DeckCard;

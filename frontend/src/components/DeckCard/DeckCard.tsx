import { Link } from 'react-router';
import type { Topic } from '../../common/types';
import styles from './DeckCard.module.css';

interface DeckCardProps {
  topic: Topic;
  name: string;
  rusty: number;
  studied: number;
  to: string;
}

const DeckCard = ({ topic, name, rusty, studied, to }: DeckCardProps) => {
  const Icon = topic.icon;
  return (
    <li>
      <Link
        to={to}
        className={styles.deckCard}
        style={
          topic.colour
            ? { background: topic.colour }
            : { background: 'var(--card-1)' }
        }
      >
        <h3 className={styles.cardNameContainer}>
          {Icon ? (
            <div className={styles.iconContainer}>
              <Icon size={32} className={styles.icon} />
            </div>
          ) : null}
          <span className={styles.topic}>{topic.title}</span>{' '}
          <span className={styles.name}>{name}</span>
        </h3>
        <p className={styles.status}>
          {rusty} rusty, {studied} studied
        </p>
      </Link>
    </li>
  );
};

export default DeckCard;
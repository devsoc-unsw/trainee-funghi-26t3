import { useState } from 'react';
import Button from '../components/Button/Button';
import ButtonList from '../components/ButtonList/ButtonList';
import DeckCard from '../components/DeckCard/DeckCard';
import dummyTopics from '../dummy/topics';
import styles from './index.module.css';
import {
  HomeIcon,
  PanelLeftClose,
  PanelLeftOpen,
  PlayingCardsFan,
  SquarePen,
  User,
  Users,
} from 'lucide-react';

const Home = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={styles.homePage}>
      <nav className={styles.leftNav}>
        <ButtonList>
          <Button
            icon={sidebarOpen ? PanelLeftClose : PanelLeftOpen}
            isExpanded={sidebarOpen}
            onClick={() => {
              setSidebarOpen(!sidebarOpen);
            }}
          >
            Toggle sidebar
          </Button>
          <Button icon={HomeIcon} isExpanded={sidebarOpen}>
            Home
          </Button>
        </ButtonList>
        <ButtonList>
          <Button icon={PlayingCardsFan} isExpanded={sidebarOpen}>
            Flashcard sets
          </Button>
          <Button icon={Users} isExpanded={sidebarOpen}>
            Friends
          </Button>
          <Button icon={SquarePen} isExpanded={sidebarOpen}>
            Create a deck
          </Button>
        </ButtonList>
        <ButtonList>
          <Button icon={User} isExpanded={sidebarOpen}>
            Your profile
          </Button>
        </ButtonList>
      </nav>
      <div className={styles.main}>
        <header className={styles.header}>
          <h1>Evening recall session?</h1>
          <ButtonList>
            {dummyTopics.map((topic) => (
              <li key={topic.title}>
                <Button icon={topic.icon}>{topic.title}</Button>
              </li>
            ))}
          </ButtonList>
        </header>
        <main className={styles.recentDecksContainer}>
          <h2>Recent Decks</h2>
          <ul className={styles.recentDecksGrid}>
            {dummyTopics.map((topic) => (
              <DeckCard
                key={topic.title}
                topic={topic}
                name={`${topic.title} thing idk hello bruh omg yo`}
                rusty={20}
                studied={10}
              />
            ))}
          </ul>
        </main>
      </div>
      <aside>
        <section aria-label='Your Profile'>
          <div className={styles.profileNameAndPicture}>
            <div
              className={styles.profilePicture}
              aria-label='Profile picture'
            />
            <p>lachlantula</p>
          </div>
          <p>
            <h2>Your activity</h2>
            <p>2.5h</p>
          </p>
        </section>
        <section>
          <h2>Leaderboard</h2>
          <ul className={styles.leaderboardList}>
            <li>#1 - simbache</li>
            <li>#2 - pranav071163</li>
            <li>#3 - convexconcave</li>
            <li>#4 - chiffont</li>
          </ul>
        </section>
      </aside>
    </div>
  );
};

export default Home;

import Button from '../components/Button/Button';
import ButtonList from '../components/ButtonList/ButtonList';
import DeckCard from '../components/DeckCard/DeckCard';
import LeftNav from '../components/LeftNav.tsx/LeftNav';
import ProfilePicture from '../components/ProfilePicture/ProfilePicture';
import dummyTopics from '../dummy/topics';
import styles from './index.module.css';
const Home = () => {
  return (
    <div className={styles.homePage}>
      <LeftNav />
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
                to='/flashcards'
              />
            ))}
          </ul>
        </main>
      </div>
      <aside className={styles.profileAside}>
        <section className={styles.profile} aria-label='Your Profile'>
          <div className={styles.profileNameAndPicture}>
            <ProfilePicture size={192} />
            <p>lachlantula</p>
          </div>
          <section className={styles.profileActivity}>
            <h2>Your activity</h2>
            <p>2.5h</p>
          </section>
        </section>
        <section className={styles.leaderboard}>
          <h2>Leaderboard</h2>
          <ul className={styles.leaderboardList}>
            <li>
              <ProfilePicture /> #1 - simbache
            </li>
            <li>
              <ProfilePicture />
              #2 - pranav071163
            </li>
            <li>
              <ProfilePicture />
              #3 - convexconcave
            </li>
            <li>
              <ProfilePicture />
              #4 - chiffont
            </li>
          </ul>
        </section>
      </aside>
    </div>
  );
};

export default Home;

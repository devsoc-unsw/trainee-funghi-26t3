import Button from '../components/Button.tsx/Button';
import DeckCard from '../components/DeckCard.tsx/DeckCard';
import styles from './index.module.css';

const Home = () => {
  return (
    <div className={styles.homePage}>
      <nav className={styles.leftNav}>
        <div>
          <button>Toggle sidebar</button>
          <button>Home</button>
        </div>
        <div>
          <button>Flashcard sets</button>
          <button>Friends</button>
          <button>Create a deck</button>
        </div>
        <div>
          <button>Your profile</button>
        </div>
      </nav>
      <div className={styles.main}>
        <header>
          <h1>Evening recall session?</h1>
          <ul>
            <li>
              <Button>All</Button>
            </li>
            <li>
              <Button>COMP3331</Button>
            </li>
            <li>
              <Button>COMP2521</Button>
            </li>
            <li>
              <Button>COMP2521</Button>
            </li>
          </ul>
        </header>
        <main>
          <h2>Recent Decks</h2>
          <ul className={styles.recentDecksGrid}>
            <DeckCard
              topic={{ title: 'COMP3331 ' }}
              name='Networks topic idk'
              rusty={20}
              studied={10}
            />
            <DeckCard
              topic={{ title: 'COMP3331 ' }}
              name='Networks topic idk'
              rusty={20}
              studied={10}
            />
            <DeckCard
              topic={{ title: 'COMP3331 ' }}
              name='Networks topic idk'
              rusty={20}
              studied={10}
            />
            <DeckCard
              topic={{ title: 'COMP3331 ' }}
              name='Networks topic idk'
              rusty={20}
              studied={10}
            />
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

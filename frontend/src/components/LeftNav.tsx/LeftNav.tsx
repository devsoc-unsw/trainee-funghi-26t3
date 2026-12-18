import styles from './LeftNav.module.css';
import Button from '../Button/Button';
import ButtonList from '../ButtonList/ButtonList';
import { useState } from 'react';
import {
  HomeIcon,
  PanelLeftClose,
  PanelLeftOpen,
  PlayingCardsFan,
  SquarePen,
  User,
  Users,
} from 'lucide-react';
import clsx from 'clsx';

const LeftNav = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <nav
      className={clsx(
        styles.leftNav,
        sidebarOpen === false && styles.collapsed,
      )}
    >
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
  );
};

export default LeftNav;

import type { LucideIcon } from 'lucide-react';
import styles from './Button.module.css';
import clsx from 'clsx';

interface ButtonProps {
  isExpandedState?: [boolean, setIsExpanded?: React.SetStateAction<boolean>];
  icon?: LucideIcon;
  children: React.ReactNode;
}

const Button = ({ isExpandedState, icon: Icon, children }: ButtonProps) => {
  const expanded = isExpandedState === undefined ? true : isExpandedState[0];
  if (Icon === undefined && isExpandedState && isExpandedState[0] === false) {
    console.error('Shrunk button but no icon found!');
  }
  return (
    <button className={styles.button}>
      {Icon ? (
        <div className={styles.iconContainer}>
          <Icon size={32} />
        </div>
      ) : null}
      <div className={clsx(expanded === false && styles.hidden)}>
        {children}
      </div>
    </button>
  );
};

export default Button;

import styles from './Button.module.css';
import clsx from 'clsx';

interface ButtonProps {
  isExpandedState?: [boolean, setIsExpanded?: React.SetStateAction<boolean>];
  icon?: string;
  children: React.ReactNode;
}

const Button = ({ isExpandedState, icon, children }: ButtonProps) => {
  const expanded = isExpandedState === undefined ? true : isExpandedState[0];

  return (
    <button className={styles.button}>
      {icon ? <img src={icon} aria-label='hidden' /> : null}
      <div className={clsx(expanded === false && styles.hidden)}>
        {children}
      </div>
    </button>
  );
};

export default Button;

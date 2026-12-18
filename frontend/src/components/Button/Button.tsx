import type { LucideIcon } from 'lucide-react';
import styles from './Button.module.css';
import clsx from 'clsx';

interface ButtonProps {
  isExpanded?: boolean;
  icon?: LucideIcon;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button = ({
  isExpanded,
  icon: Icon,
  children,
  onClick: onClickFn,
}: ButtonProps) => {
  const expanded = isExpanded === undefined ? true : isExpanded;
  if (Icon === undefined && isExpanded === false) {
    console.error('Shrunk button but no icon found!');
  }
  return (
    <button
      className={clsx(styles.button, expanded === false && styles.collapsed)}
      onClick={(e) => {
        if (onClickFn) onClickFn(e);
      }}
    >
      {Icon ? (
        <div className={styles.iconContainer}>
          <Icon size={32} />
        </div>
      ) : null}
      <div
        className={clsx(
          styles.labelWrap,
          expanded === false && styles.collapsed,
        )}
      >
        <div className={styles.children}>{children}</div>
      </div>
    </button>
  );
};

export default Button;

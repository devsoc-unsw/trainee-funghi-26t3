import clsx from 'clsx';
import styles from './ButtonList.module.css';

interface ButtonListProps {
  direction?: 'horizontal' | 'vertical';
  children: React.ReactNode;
}

const ButtonList = ({ direction, children }: ButtonListProps) => {
  return (
    <ul
      className={clsx(
        styles.buttonList,
        direction === 'vertical' && styles.vertical,
      )}
    >
      {children}
    </ul>
  );
};

export default ButtonList;

import { CheckCircle } from 'lucide-react';
import styles from './Header.module.css';

type HeaderProps = {
  activeCount: number;
  totalCount: number;
};

export default function Header({ activeCount, totalCount }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.titleRow}>
        <CheckCircle size={32} className={styles.icon} />
        <h1 className={styles.title}>Todo App</h1>
      </div>
      <p className={styles.subtitle}>
        {totalCount === 0
          ? 'Your task list is empty'
          : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
      </p>
    </header>
  );
}

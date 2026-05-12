import clsx from 'clsx';
import type { FilterType } from '@/types';
import styles from './FilterBar.module.css';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f.value}
            className={clsx(styles.filterBtn, filter === f.value && styles.active)}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
            {f.value === 'active' && activeCount > 0 && (
              <span className={styles.badge}>{activeCount}</span>
            )}
            {f.value === 'completed' && completedCount > 0 && (
              <span className={styles.badgeCompleted}>{completedCount}</span>
            )}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </div>
  );
}

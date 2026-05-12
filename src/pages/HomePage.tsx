import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import styles from './HomePage.module.css';

export default function HomePage() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Header activeCount={activeCount} totalCount={totalCount} />
        <TodoInput onAdd={addTodo} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        {totalCount === 0 && (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>No todos yet</p>
            <p className={styles.emptySubtitle}>Add a task above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

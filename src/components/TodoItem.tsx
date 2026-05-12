import { useState } from 'react';
import { Check, Trash2, Pencil, X, Save } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  function handleSave(): void {
    const trimmed = editValue.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
      setIsEditing(false);
    }
  }

  function handleCancel(): void {
    setEditValue(todo.text);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      {isEditing ? (
        <div className={styles.editRow}>
          <input
            type="text"
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button className={styles.saveBtn} onClick={handleSave} aria-label="Save">
            <Save size={16} />
          </button>
          <button className={styles.cancelBtn} onClick={handleCancel} aria-label="Cancel">
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className={styles.viewRow}>
          <button
            className={clsx(styles.checkbox, todo.completed && styles.checked)}
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {todo.completed && <Check size={14} />}
          </button>
          <span className={clsx(styles.text, todo.completed && styles.textCompleted)}>
            {todo.text}
          </span>
          <div className={styles.actions}>
            <button
              className={styles.editBtn}
              onClick={() => setIsEditing(true)}
              aria-label="Edit todo"
            >
              <Pencil size={15} />
            </button>
            <button
              className={styles.deleteBtn}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete todo"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

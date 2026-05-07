import styles from './TodoPage.module.css';
import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';

export default function TodoPage() {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    todos,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized, get things done.</p>
        </header>

        <TodoInput onAdd={addTodo} />

        {todos.length > 0 && (
          <div className={styles.card}>
            <div className={styles.toggleAllRow}>
              <button
                className={styles.toggleAllBtn}
                onClick={toggleAll}
                title="Toggle all"
              >
                <span
                  className={`${styles.toggleAllIcon} ${
                    todos.every(t => t.completed) ? styles.allCompleted : ''
                  }`}
                >
                  &#10003;
                </span>
                <span className={styles.toggleAllLabel}>
                  {todos.every(t => t.completed) ? 'Mark all active' : 'Mark all complete'}
                </span>
              </button>
            </div>

            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />

            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          </div>
        )}

        {todos.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>✓</div>
            <p className={styles.emptyText}>No todos yet. Add one above!</p>
          </div>
        )}
      </div>
    </div>
  );
}

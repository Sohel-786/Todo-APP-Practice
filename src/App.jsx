import { useCallback } from 'react';
import style from './App.module.css';
import TodoInput from './components/TodoInput/TodoInput';
import TodoList from './components/TodoList';
import { useTodos } from './hooks/useTodos';

function App() {
  const { todos, loading, error, createTodo, updateTodoStatus, deleteTodo } = useTodos();

  const handleCreateTodo = useCallback(
    async (todoData) => {
      try {
        await createTodo(todoData);
      } catch (err) {
        // Error is handled in the hook
        console.error('Failed to create todo:', err);
      }
    },
    [createTodo]
  );

  const handleStatusChange = useCallback(
    async (uid) => {
      await updateTodoStatus(uid);
    },
    [updateTodoStatus]
  );

  const handleTodoRemoval = useCallback(
    async (uid) => {
      await deleteTodo(uid);
    },
    [deleteTodo]
  );

  return (
    <>
      <TodoInput handleTodos={handleCreateTodo} />
      
      {loading && (
        <div className={style.loadingContainer}>
          <p className={style.loadingText}>Loading todos...</p>
        </div>
      )}

      {error && (
        <div className={style.errorContainer}>
          <p className={style.errorText}>{error}</p>
        </div>
      )}

      <div className={style.todoList}>
        <TodoList list={todos} fn1={handleStatusChange} fn2={handleTodoRemoval} />
      </div>
    </>
  );
}

export default App;

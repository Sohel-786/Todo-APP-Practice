import { useState, useEffect, useCallback } from 'react';
import * as todoService from '../services/todoService';
import { ERROR_MESSAGES } from '../constants';

/**
 * Custom hook for managing todos
 * Provides state management and CRUD operations for todos
 */
export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all todos
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.getAllTodos();
      setTodos(data);
    } catch (err) {
      const errorMessage = err.cause?.response
        ? ERROR_MESSAGES.NETWORK_ERROR
        : ERROR_MESSAGES.FETCH_TODOS;
      setError(errorMessage);
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Create a new todo
  const createTodo = useCallback(async (todoData) => {
    setError(null);
    try {
      const newTodo = await todoService.createTodo(todoData);
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      return newTodo;
    } catch (err) {
      const errorMessage = err.cause?.response
        ? ERROR_MESSAGES.NETWORK_ERROR
        : ERROR_MESSAGES.CREATE_TODO;
      setError(errorMessage);
      console.error('Error creating todo:', err);
      throw err;
    }
  }, []);

  // Update todo status
  const updateTodoStatus = useCallback(
    async (uid) => {
      setError(null);
      try {
        // Find the todo to update
        const todoData = await todoService.getTodoByUid(uid);
        if (todoData.length === 0) {
          throw new Error('Todo not found');
        }

        const todoToUpdate = todoData[0];
        const updatedStatus = !todoToUpdate.status;

        // Optimistic update using functional update
        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo.uid === uid ? { ...todo, status: updatedStatus } : todo
          )
        );

        // Update on server
        await todoService.updateTodoById(todoToUpdate.id, {
          ...todoToUpdate,
          status: updatedStatus,
        });
      } catch (err) {
        // Revert optimistic update on error
        fetchTodos();
        const errorMessage = err.cause?.response
          ? ERROR_MESSAGES.NETWORK_ERROR
          : ERROR_MESSAGES.UPDATE_TODO;
        setError(errorMessage);
        console.error('Error updating todo status:', err);
      }
    },
    [fetchTodos]
  );

  // Delete a todo
  const deleteTodo = useCallback(
    async (uid) => {
      setError(null);
      try {
        // Optimistic update using functional update
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.uid !== uid));

        // Get the server id
        const todoData = await todoService.getTodoByUid(uid);
        if (todoData.length === 0) {
          throw new Error('Todo not found');
        }

        // Delete on server
        await todoService.deleteTodoById(todoData[0].id);
      } catch (err) {
        // Revert optimistic update on error
        fetchTodos();
        const errorMessage = err.cause?.response
          ? ERROR_MESSAGES.NETWORK_ERROR
          : ERROR_MESSAGES.DELETE_TODO;
        setError(errorMessage);
        console.error('Error deleting todo:', err);
      }
    },
    [fetchTodos]
  );

  return {
    todos,
    loading,
    error,
    createTodo,
    updateTodoStatus,
    deleteTodo,
    refetchTodos: fetchTodos,
  };
};


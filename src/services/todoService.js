import apiClient from '../config/api';
import { API_ENDPOINTS } from '../constants';

/**
 * Service for managing todos
 * All API calls related to todos are centralized here
 */

/**
 * Fetch all todos
 * @returns {Promise<Array>} Array of todos
 */
export const getAllTodos = async () => {
  try {
    const response = await apiClient.get(API_ENDPOINTS.TODOS);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch todos', { cause: error });
  }
};

/**
 * Fetch a todo by uid
 * @param {string} uid - Unique identifier of the todo
 * @returns {Promise<Array>} Array containing the matching todo
 */
export const getTodoByUid = async (uid) => {
  try {
    const response = await apiClient.get(API_ENDPOINTS.TODOS, {
      params: { uid },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch todo with uid: ${uid}`, { cause: error });
  }
};

/**
 * Create a new todo
 * @param {Object} todoData - Todo data to create
 * @param {string} todoData.title - Title of the todo
 * @param {boolean} todoData.status - Status of the todo
 * @param {string} todoData.uid - Unique identifier for the todo
 * @returns {Promise<Object>} Created todo
 */
export const createTodo = async (todoData) => {
  try {
    const response = await apiClient.post(API_ENDPOINTS.TODOS, todoData);
    return response.data;
  } catch (error) {
    throw new Error('Failed to create todo', { cause: error });
  }
};

/**
 * Update a todo by id
 * @param {number|string} id - ID of the todo to update
 * @param {Object} todoData - Updated todo data
 * @returns {Promise<Object>} Updated todo
 */
export const updateTodoById = async (id, todoData) => {
  try {
    const response = await apiClient.patch(`${API_ENDPOINTS.TODOS}/${id}`, todoData);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to update todo with id: ${id}`, { cause: error });
  }
};

/**
 * Delete a todo by id
 * @param {number|string} id - ID of the todo to delete
 * @returns {Promise<void>}
 */
export const deleteTodoById = async (id) => {
  try {
    await apiClient.delete(`${API_ENDPOINTS.TODOS}/${id}`);
  } catch (error) {
    throw new Error(`Failed to delete todo with id: ${id}`, { cause: error });
  }
};


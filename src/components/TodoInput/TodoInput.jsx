import { useState, useCallback } from 'react';
import { nanoid } from 'nanoid';
import style from './input.module.css';
import { TODO_STATUS } from '../../constants';

/**
 * TodoInput Component
 * @param {Object} props
 * @param {Function} props.handleTodos - Function to handle todo creation
 */
function TodoInput({ handleTodos }) {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    setText(e.target.value);
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault();
      
      const trimmedText = text.trim();
      
      if (trimmedText.length === 0) {
        alert('Please enter a todo');
        return;
      }

      if (isSubmitting) {
        return;
      }

      setIsSubmitting(true);
      
      try {
        const todoData = {
          title: trimmedText,
          status: TODO_STATUS.PENDING,
          remove: false,
          uid: nanoid(),
        };
        
        await handleTodos(todoData);
        setText('');
      } catch (error) {
        console.error('Error creating todo:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [text, isSubmitting, handleTodos]
  );

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        handleSubmit(e);
      }
    },
    [handleSubmit]
  );

  return (
    <div className={style.InputContainer}>
      <div className={style.inputBox}>
        <form onSubmit={handleSubmit}>
          <input
            value={text}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            type="text"
            placeholder="Enter Todo"
            disabled={isSubmitting}
            aria-label="Todo input"
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'Add'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TodoInput;
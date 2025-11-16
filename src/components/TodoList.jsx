import Card from './Card/Card';

/**
 * TodoList Component
 * @param {Object} props
 * @param {Array} props.list - Array of todo items
 * @param {Function} props.fn1 - Function to handle status update
 * @param {Function} props.fn2 - Function to handle todo removal
 */
function TodoList({ list, fn1, fn2 }) {
  if (!list || list.length === 0) {
    return (
      <div style={{ 
        width: '100%', 
        textAlign: 'center', 
        color: 'white', 
        padding: '40px',
        fontSize: '18px'
      }}>
        No todos yet. Add one to get started!
      </div>
    );
  }

  return (
    <>
      {list.map((todo, index) => (
        <Card
          key={todo.uid}
          todo={todo}
          index={index + 1}
          onStatusUpdate={fn1}
          onRemove={fn2}
        />
      ))}
    </>
  );
}

export default TodoList;
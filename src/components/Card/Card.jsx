import styles from './card.module.css';
import { STATUS_LABELS } from '../../constants';

function Card({ todo, index, onStatusUpdate, onRemove }) {
  const statusLabel = todo.status ? STATUS_LABELS.COMPLETED : STATUS_LABELS.PENDING;

  const handleStatusClick = () => {
    if (onStatusUpdate) {
      onStatusUpdate(todo.uid);
    }
  };

  const handleRemoveClick = () => {
    if (onRemove) {
      onRemove(todo.uid);
    }
  };

  return (
    <div className={styles.card}>
      <h3>
        {index}. {todo.title}
      </h3>

      <p>Status: {statusLabel}</p>

      <div>
        <button onClick={handleStatusClick} aria-label={`Update status of ${todo.title}`}>
          Update Status
        </button>
        <button onClick={handleRemoveClick} aria-label={`Remove ${todo.title}`}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default Card;
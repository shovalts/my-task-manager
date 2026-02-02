import { useState } from 'react';

export default function TaskItem({ task, onDelete, onToggleComplete, onEditTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEditTask(task.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="task-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <span className="task-text">{task.text}</span>
        )}
      </div>
      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSaveEdit}
              className="save-btn"
              aria-label="Save task"
            >
              Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="cancel-btn"
              aria-label="Cancel edit"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
              aria-label="Edit task"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="delete-btn"
              aria-label="Delete task"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
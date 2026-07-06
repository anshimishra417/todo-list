import React, { useState } from 'react';
import { Edit2, Trash2, Check, X, Calendar, Clock } from 'lucide-react';

export default function TaskItem({ task, onToggleStatus, onDelete, onUpdate, tasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [editError, setEditError] = useState('');

  // Format Date and Time: e.g. "Jun 22, 2026 at 10:53 PM"
  const formatDateTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    
    // Check if valid date
    if (isNaN(date.getTime())) return '';

    const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
    
    return `${date.toLocaleDateString('en-US', dateOptions)} at ${date.toLocaleTimeString('en-US', timeOptions)}`;
  };

  const handleEditStart = () => {
    setEditValue(task.title);
    setEditError('');
    setIsEditing(true);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
    setEditError('');
  };

  const handleSave = () => {
    const trimmedVal = editValue.trim();

    // 1. Validation: Cannot be empty
    if (!trimmedVal) {
      setEditError('Title cannot be empty');
      return;
    }

    // 2. Validation: Cannot duplicate other tasks (except itself)
    const isDuplicate = tasks.some(
      (t) => t.id !== task.id && t.title.toLowerCase() === trimmedVal.toLowerCase()
    );
    if (isDuplicate) {
      setEditError('Task title already exists');
      return;
    }

    onUpdate(task.id, trimmedVal);
    setIsEditing(false);
    setEditError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '0.4rem' }}>
          <div className="edit-input-wrapper">
            <input
              type="text"
              className="task-edit-input"
              value={editValue}
              onChange={(e) => {
                setEditValue(e.target.value);
                if (editError) setEditError('');
              }}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Edit task title"
            />
            <div className="task-edit-actions">
              <button 
                onClick={handleSave} 
                className="edit-save-btn" 
                title="Save changes"
                aria-label="Save changes"
              >
                <Check size={16} />
              </button>
              <button 
                onClick={handleEditCancel} 
                className="edit-cancel-btn" 
                title="Cancel changes"
                aria-label="Cancel changes"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          {editError && (
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-danger)', fontWeight: '500', marginLeft: '0.25rem' }}>
              {editError}
            </span>
          )}
        </div>
      ) : (
        <>
          <div className="task-item-left">
            <div className="task-checkbox-wrapper">
              <button
                type="button"
                className={`task-checkbox-btn ${task.completed ? 'checked' : ''}`}
                onClick={() => onToggleStatus(task.id)}
                title={task.completed ? 'Mark as pending' : 'Mark as completed'}
                aria-label={task.completed ? 'Mark task pending' : 'Mark task completed'}
              >
                <Check size={14} strokeWidth={3} />
              </button>
            </div>
            
            <div className="task-details">
              <span className="task-title">{task.title}</span>
              <div className="task-meta">
                <span className={`task-status-badge ${task.completed ? 'completed' : 'pending'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={12} />
                  {formatDateTime(task.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="task-actions">
            <button
              onClick={handleEditStart}
              className="action-btn edit"
              title="Edit task title"
              aria-label="Edit task title"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="action-btn delete"
              title="Delete task"
              aria-label="Delete task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

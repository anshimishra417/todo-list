import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export default function TaskForm({ onAddTask, tasks }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Trim spaces
    const trimmedTitle = title.trim();

    // 1. Validation: No empty tasks
    if (!trimmedTitle) {
      setError('Task title cannot be empty.');
      return;
    }

    // 2. Validation: No duplicate tasks (case-insensitive check)
    const isDuplicate = tasks.some(
      (task) => task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );
    if (isDuplicate) {
      setError('This task already exists.');
      return;
    }

    // Success: add task and clear form
    onAddTask(trimmedTitle);
    setTitle('');
    setError('');
  };

  const handleChange = (e) => {
    setTitle(e.target.value);
    if (error) {
      setError(''); // Clear error on typing
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" noValidate>
      <div className="form-group">
        <input
          type="text"
          className="task-input"
          placeholder="Write a new task..."
          value={title}
          onChange={handleChange}
          aria-label="New task title"
        />
        {error && <span className="validation-error">{error}</span>}
      </div>
      <button type="submit" className="add-task-btn">
        <Plus size={20} />
        <span>Add Task</span>
      </button>
    </form>
  );
}

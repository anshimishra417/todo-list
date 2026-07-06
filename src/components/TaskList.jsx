import React from 'react';
import TaskItem from './TaskItem';
import { Inbox, ShieldAlert } from 'lucide-react';

export default function TaskList({ 
  tasks, 
  filteredTasks, 
  filter, 
  searchQuery, 
  onToggleStatus, 
  onDelete, 
  onUpdate 
}) {
  
  // Custom helper to decide what text to show in the empty state
  const getEmptyStateContent = () => {
    if (tasks.length === 0) {
      return {
        title: "Your workspace is clear",
        description: "Add a task above to start organizing your day. Stay productive!"
      };
    }
    if (searchQuery) {
      return {
        title: "No matching results found",
        description: `We couldn't find any tasks matching "${searchQuery}". Try editing your query.`
      };
    }
    if (filter === 'completed') {
      return {
        title: "No completed tasks yet",
        description: "Finish a task and check it off to see it here. You can do it!"
      };
    }
    if (filter === 'pending') {
      return {
        title: "All caught up!",
        description: "No pending tasks remaining. Great job completing your workload!"
      };
    }
    return {
      title: "No tasks found",
      description: "Try changing your filter settings or search terms."
    };
  };

  if (filteredTasks.length === 0) {
    const content = getEmptyStateContent();
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ opacity: 0.85, width: '100%', maxWidth: '120px' }}
          >
            {/* Soft decorative background circles */}
            <circle cx="60" cy="60" r="48" fill="var(--bg-radial-1)" />
            <circle cx="85" cy="40" r="16" fill="var(--bg-radial-2)" />
            
            {/* Draw a notebook and checklist visual */}
            <rect x="36" y="28" width="48" height="64" rx="6" fill="var(--card-bg)" stroke="var(--glass-border)" strokeWidth="3" />
            <line x1="46" y1="42" x2="60" y2="42" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="52" x2="74" y2="52" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="62" x2="66" y2="62" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* A small completion checkmark badge */}
            <circle cx="80" cy="74" r="14" fill="var(--accent-success)" />
            <path d="M74 74L78 78L86 70" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3>{content.title}</h3>
        <p>{content.description}</p>
      </div>
    );
  }

  return (
    <div className="task-list-wrapper">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
          onUpdate={onUpdate}
          tasks={tasks}
        />
      ))}
    </div>
  );
}

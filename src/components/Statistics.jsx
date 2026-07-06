import React from 'react';
import { ListTodo, CheckCircle2, Clock, Award } from 'lucide-react';

export default function Statistics({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <section className="stats-container" aria-label="Task statistics">
      <div className="stats-card">
        <div className="stats-card-title">
          <ListTodo size={16} />
          Total Tasks
        </div>
        <div className="stats-card-value">{totalTasks}</div>
      </div>

      <div className="stats-card completed">
        <div className="stats-card-title">
          <CheckCircle2 size={16} style={{ color: 'var(--accent-success)' }} />
          Completed
        </div>
        <div className="stats-card-value">{completedTasks}</div>
      </div>

      <div className="stats-card pending">
        <div className="stats-card-title">
          <Clock size={16} style={{ color: 'var(--accent-warning)' }} />
          Pending
        </div>
        <div className="stats-card-value">{pendingTasks}</div>
      </div>

      <div className="stats-card ratio">
        <div className="stats-card-title">
          <Award size={16} />
          Progress
        </div>
        <div className="stats-card-value">{completionPercentage}%</div>
        <div className="stats-ratio-progress">
          <div 
            className="stats-ratio-bar" 
            style={{ width: `${completionPercentage}%` }}
            role="progressbar"
            aria-valuenow={completionPercentage}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      </div>
    </section>
  );
}

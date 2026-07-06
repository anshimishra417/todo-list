import React from 'react';
import { Filter, Trash2 } from 'lucide-react';

export default function FilterBar({ filter, setFilter, onClearAll, tasks }) {
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="filter-wrapper">
      <button
        onClick={() => setFilter('all')}
        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        aria-label="Show all tasks"
      >
        <span>All</span>
        <span className="filter-badge" style={{
          fontSize: '0.75rem',
          background: filter === 'all' ? 'rgba(255,255,255,0.25)' : 'var(--input-border)',
          padding: '0.1rem 0.4rem',
          borderRadius: '10px',
          fontWeight: '700',
          color: filter === 'all' ? '#ffffff' : 'var(--text-secondary)'
        }}>{totalCount}</span>
      </button>

      <button
        onClick={() => setFilter('completed')}
        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        aria-label="Show completed tasks"
      >
        <span>Completed</span>
        <span className="filter-badge" style={{
          fontSize: '0.75rem',
          background: filter === 'completed' ? 'rgba(255,255,255,0.25)' : 'var(--input-border)',
          padding: '0.1rem 0.4rem',
          borderRadius: '10px',
          fontWeight: '700',
          color: filter === 'completed' ? '#ffffff' : 'var(--text-secondary)'
        }}>{completedCount}</span>
      </button>

      <button
        onClick={() => setFilter('pending')}
        className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
        aria-label="Show pending tasks"
      >
        <span>Pending</span>
        <span className="filter-badge" style={{
          fontSize: '0.75rem',
          background: filter === 'pending' ? 'rgba(255,255,255,0.25)' : 'var(--input-border)',
          padding: '0.1rem 0.4rem',
          borderRadius: '10px',
          fontWeight: '700',
          color: filter === 'pending' ? '#ffffff' : 'var(--text-secondary)'
        }}>{pendingCount}</span>
      </button>

      <button
        onClick={onClearAll}
        className="clear-btn"
        disabled={totalCount === 0}
        title="Clear all tasks"
        aria-label="Clear all tasks"
      >
        <Trash2 size={16} />
        <span className="clear-btn-text" style={{ display: 'inline' }}>Clear All</span>
      </button>
    </div>
  );
}

import React from 'react';
import { Sun, Moon, CheckSquare } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
  // Format current date: e.g., "Monday, June 22, 2026"
  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="todo-header">
      <div className="header-brand">
        <h1>
          <CheckSquare className="brand-icon" size={32} style={{ color: 'var(--accent-primary)' }} />
          ZenTodo
        </h1>
        <p>{formatDate()}</p>
      </div>
      <div className="header-actions">
        <button 
          onClick={toggleTheme} 
          className="theme-toggle-btn"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}

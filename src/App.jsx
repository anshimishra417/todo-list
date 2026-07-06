import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Statistics from './components/Statistics';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ConfirmationModal from './components/ConfirmationModal';
import Toast from './components/Toast';

// Helper to load initial tasks
const getInitialTasks = () => {
  const saved = localStorage.getItem('zen_tasks');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing tasks from localStorage", e);
    }
  }
  
  // High-quality defaults for new users
  return [
    {
      id: 'sample-1',
      title: 'Welcome to ZenTodo! 🚀',
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 'sample-2',
      title: 'Toggle Dark Mode using the button in the top right 🌓',
      completed: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() // 5 mins ago
    },
    {
      id: 'sample-3',
      title: 'Complete this task to see statistics progress update! 🎉',
      completed: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString() // 1 hour ago
    }
  ];
};

// Helper to load initial theme
const getInitialTheme = () => {
  const saved = localStorage.getItem('zen_theme');
  if (saved === 'light' || saved === 'dark') return saved;
  
  // Match system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export default function App() {
  // App States
  const [tasks, setTasks] = useState(getInitialTasks);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState({ isOpen: false, type: null, targetId: null });

  // 1. Loading Simulation on startup
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200); // 1.2s loading state
    return () => clearTimeout(timer);
  }, []);

  // 2. Sync theme state to HTML body and localStorage
  useEffect(() => {
    const root = document.querySelector('.app-container');
    if (root) {
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    localStorage.setItem('zen_theme', theme);
  }, [theme]);

  // 3. Sync tasks to localStorage on change
  useEffect(() => {
    localStorage.setItem('zen_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- Toast Manager Functions ---
  const addToast = (message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type, isRemoving: false }]);

    // Trigger exit animation shortly before removing
    setTimeout(() => {
      setToasts((prev) => 
        prev.map((t) => t.id === id ? { ...t, isRemoving: true } : t)
      );
    }, 3200);

    // Remove from DOM
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Task Management Functions ---
  
  // Add task
  const handleAddTask = (title) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [newTask, ...prev]);
    addToast('Task added successfully!', 'success');
  };

  // Toggle complete/pending status
  const handleToggleStatus = (id) => {
    setTasks((prev) => 
      prev.map((task) => {
        if (task.id === id) {
          const nextCompleted = !task.completed;
          addToast(
            nextCompleted ? 'Task completed! Keep it up! 🎉' : 'Task marked as pending.', 
            nextCompleted ? 'success' : 'info'
          );
          return { ...task, completed: nextCompleted };
        }
        return task;
      })
    );
  };

  // Update task title (Inline Edit)
  const handleUpdateTask = (id, newTitle) => {
    setTasks((prev) => 
      prev.map((task) => {
        if (task.id === id) {
          if (task.title !== newTitle) {
            addToast('Task updated successfully.', 'info');
            return { ...task, title: newTitle };
          }
        }
        return task;
      })
    );
  };

  // Open confirmation modal for single deletion
  const handleDeleteRequest = (id) => {
    setModal({
      isOpen: true,
      type: 'delete_task',
      targetId: id
    });
  };

  // Open confirmation modal for clearing all
  const handleClearAllRequest = () => {
    setModal({
      isOpen: true,
      type: 'clear_all',
      targetId: null
    });
  };

  // Confirm action in modal
  const handleConfirmModal = () => {
    if (modal.type === 'delete_task') {
      const taskToDelete = tasks.find(t => t.id === modal.targetId);
      setTasks((prev) => prev.filter((task) => task.id !== modal.targetId));
      addToast(
        taskToDelete ? `Deleted "${taskToDelete.title.substring(0, 15)}..."` : 'Task deleted.', 
        'danger'
      );
    } else if (modal.type === 'clear_all') {
      setTasks([]);
      addToast('All tasks cleared successfully.', 'danger');
    }
    
    // Close modal
    setModal({ isOpen: false, type: null, targetId: null });
  };

  // Cancel action in modal
  const handleCancelModal = () => {
    setModal({ isOpen: false, type: null, targetId: null });
  };

  // Theme Toggler
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // --- Filtering & Searching Logic ---
  const filteredTasks = tasks.filter((task) => {
    // 1. Filter by category
    if (filter === 'completed' && !task.completed) return false;
    if (filter === 'pending' && task.completed) return false;
    
    // 2. Filter by search query
    if (searchQuery) {
      return task.title.toLowerCase().includes(searchQuery.toLowerCase());
    }

    return true;
  });

  // Render Loading Animation
  if (isLoading) {
    return (
      <div className="app-loader-container" data-theme={theme}>
        <div className="app-loader">
          <div></div>
          <div></div>
        </div>
        <div className="app-loader-text">Loading ZenTodo...</div>
      </div>
    );
  }

  // Get confirmation modal labels dynamically
  const getModalLabels = () => {
    if (modal.type === 'delete_task') {
      const task = tasks.find(t => t.id === modal.targetId);
      return {
        title: 'Delete Task',
        message: task 
          ? `Are you sure you want to delete "${task.title}"? This action cannot be undone.`
          : 'Are you sure you want to delete this task? This action cannot be undone.'
      };
    }
    return {
      title: 'Clear All Tasks',
      message: 'Are you sure you want to clear all tasks from your workspace? This will permanently delete all entries.'
    };
  };

  const modalLabels = getModalLabels();

  return (
    <div className={`app-container ${theme}`}>
      {/* Background blobs for premium ambient glow */}
      <div className="app-bg-blob blob-1"></div>
      <div className="app-bg-blob blob-2"></div>

      <main className="todo-workspace">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <Statistics tasks={tasks} />

        <div className="controls-container">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <FilterBar 
            filter={filter} 
            setFilter={setFilter} 
            onClearAll={handleClearAllRequest}
            tasks={tasks}
          />
        </div>

        <TaskForm onAddTask={handleAddTask} tasks={tasks} />

        <TaskList
          tasks={tasks}
          filteredTasks={filteredTasks}
          filter={filter}
          searchQuery={searchQuery}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteRequest}
          onUpdate={handleUpdateTask}
        />
      </main>

      {/* Confirmation Overlay */}
      <ConfirmationModal
        isOpen={modal.isOpen}
        title={modal.title || modalLabels.title}
        message={modal.message || modalLabels.message}
        onConfirm={handleConfirmModal}
        onCancel={handleCancelModal}
      />

      {/* Dynamic Toast Feed */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}

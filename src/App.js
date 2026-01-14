import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './Login';
import Signup from './Signup';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState('all'); // all, today, important
  const [darkMode, setDarkMode] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null); // Track logged in user

  // Load todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Apply dark mode
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : '';
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const fetchTodos = () => {
    console.log('Fetching todos...');
    fetch('http://localhost:8080/api/todos')
      .then(response => {
        console.log('Fetch response status:', response.status);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('Fetched todos:', data);
        setTodos(data);
      })
      .catch(error => {
        console.error('Error fetching todos:', error);
        alert('Failed to fetch todos: ' + error.message);
      });
  };

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        title: inputValue.trim(),
        description: '',
        completed: false,
        dueDate: dueDate || null,
        priority: priority,
        category: category,
        createdAt: new Date().toISOString(),
      };
      console.log('Adding todo:', newTodo);
      fetch('http://localhost:8080/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTodo),
      })
        .then(response => {
          console.log('Response status:', response.status);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          console.log('Response data:', data);
          setTodos([...todos, data]);
          setInputValue('');
          setDueDate('');
          setPriority('medium');
          setCategory('Personal');
        })
        .catch(error => {
          console.error('Error adding todo:', error);
          alert('Failed to add todo: ' + error.message);
        });
    }
  };

  const toggleTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      const updatedTodo = { ...todo, completed: !todo.completed };
      fetch(`http://localhost:8080/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedTodo),
      })
        .then(response => response.json())
        .then(data => {
          setTodos(todos.map(t => t.id === id ? data : t));
        })
        .catch(error => console.error('Error updating todo:', error));
    }
  };

  const deleteTodo = (id) => {
    fetch(`/api/todos/${id}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (response.ok) {
          setTodos(todos.filter(todo => todo.id !== id));
        }
      })
      .catch(error => console.error('Error deleting todo:', error));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const handleLogin = (email, password) => {
    // Simple login - set user state
    setUser({ email, type: 'login' });
    setShowAuth(false);
  };

  const handleSignup = (email, password) => {
    // Simple signup - set user state
    setUser({ email, type: 'signup' });
    setShowSignup(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' ||
                         (filter === 'completed' && todo.completed) ||
                         (filter === 'pending' && !todo.completed) ||
                         (filter === 'high' && todo.priority === 'high') ||
                         (filter === 'medium' && todo.priority === 'medium') ||
                         (filter === 'low' && todo.priority === 'low') ||
                         (filter === 'Personal' && todo.category === 'Personal') ||
                         (filter === 'Work' && todo.category === 'Work') ||
                         (filter === 'Shopping' && todo.category === 'Shopping');

    const today = new Date().toDateString();
    const matchesView = view === 'all' ||
                       (view === 'today' && todo.dueDate && new Date(todo.dueDate).toDateString() === today) ||
                       (view === 'important' && todo.priority === 'high');

    return matchesSearch && matchesFilter && matchesView;
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-top">
          <h1>Todo List</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {user && (
              <div style={{ 
                backgroundColor: user.type === 'login' ? '#4CAF50' : '#2196F3', 
                color: 'white', 
                padding: '5px 12px', 
                borderRadius: '20px', 
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span>{user.type === 'login' ? '🔐' : '✨'}</span>
                <span>{user.type === 'login' ? 'Logged in' : 'Signed up'} as {user.email}</span>
                <button 
                  onClick={handleLogout}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'white', 
                    cursor: 'pointer',
                    fontSize: '16px',
                    marginLeft: '5px'
                  }}
                  title="Logout"
                >
                  ×
                </button>
              </div>
            )}
            {!user && (
              <button onClick={() => setShowAuth(true)} style={{ 
                padding: '8px 16px', 
                backgroundColor: '#61dafb', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer',
                color: '#282c34',
                fontWeight: 'bold'
              }}>
                Login/Signup
              </button>
            )}
            <button onClick={() => setDarkMode(!darkMode)} className="dark-mode-toggle">
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <div className="view-buttons">
          <button onClick={() => setView('all')} className={view === 'all' ? 'active' : ''}>All</button>
          <button onClick={() => setView('today')} className={view === 'today' ? 'active' : ''}>My Day</button>
          <button onClick={() => setView('important')} className={view === 'important' ? 'active' : ''}>Important</button>
        </div>

        <div className="search-filter">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Shopping">Shopping</option>
          </select>
        </div>

        <div className="todo-input">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new todo..."
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            placeholder="Due date"
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Shopping">Shopping</option>
          </select>
          <button onClick={addTodo}>Add</button>
        </div>

        <ul className="todo-list">
          {filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <div className="todo-content">
                <span>{todo.title}</span>
                {todo.dueDate && <small>Due: {new Date(todo.dueDate).toLocaleDateString()}</small>}
                <small>Category: {todo.category}</small>
              </div>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </header>

      {showAuth && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }} onClick={() => setShowAuth(false)}>
          <div style={{
            backgroundColor: darkMode ? '#333' : 'white',
            borderRadius: '8px',
            position: 'relative',
            maxWidth: '400px',
            width: '90%'
          }} onClick={(e) => e.stopPropagation()}>
            {showSignup ? (
              <Signup onSignup={handleSignup} />
            ) : (
              <Login onLogin={handleLogin} />
            )}
            <div style={{ textAlign: 'center', padding: '10px', borderTop: '1px solid #ddd' }}>
              <button onClick={() => setShowSignup(!showSignup)} style={{
                background: 'none',
                border: 'none',
                color: '#61dafb',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}>
                {showSignup ? 'Already have an account? Login' : 'Need an account? Signup'}
              </button>
            </div>
            <button onClick={() => setShowAuth(false)} style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#61dafb'
            }}>×</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

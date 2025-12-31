import { useState, useEffect } from 'react'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import { AuthProvider, useAuth } from './context/AuthContext'

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

const API_URL = 'http://localhost:5000/api/todos';

function TodoApp() {
  const { user, token, logout, isAuthenticated, login } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchTodos();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    const root = document.getElementById('root');
    if (root) {
      if (isAuthenticated) {
        root.classList.remove('has-auth');
      } else {
        root.classList.add('has-auth');
      }
    }
  }, [isAuthenticated]);

  const fetchTodos = async () => {
    if (!token) {
      console.log('No token available, skipping fetch');
      return;
    }
    
    setLoading(true);
    try {
      console.log('Fetching todos with token:', token.substring(0, 20) + '...');
      const response = await fetch(API_URL, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Fetch error:', errorData);
        throw new Error(errorData.message || 'Failed to fetch todos');
      }
      
      const data = await response.json();
      console.log('Fetched todos:', data);
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
      // Don't clear todos on error, just log it
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ text: inputValue }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add todo');
      }
      
      const newTodo = await response.json();
      setTodos([newTodo, ...todos]);
      setInputValue('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: !completed }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      
      const updatedTodo = await response.json();
      setTodos(todos.map(todo => todo._id === id ? updatedTodo : todo));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleAuthSuccess = (token: string, user: any) => {
    login(token, user);
  };

  if (!isAuthenticated) {
    return currentView === 'login' ? (
      <Login
        onLogin={handleAuthSuccess}
        onSwitchToSignup={() => setCurrentView('signup')}
      />
    ) : (
      <Signup
        onSignup={handleAuthSuccess}
        onSwitchToLogin={() => setCurrentView('login')}
      />
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Todo List</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}!</span>
          <button onClick={logout} className="logout-button">Logout</button>
        </div>
      </div>
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="todo-button">Add Todo</button>
      </form>

      {loading ? (
        <p>Loading todos...</p>
      ) : (
        <div className="todo-list">
          {todos.length === 0 ? (
            <p>No todos yet. Add one above!</p>
          ) : (
            todos.map((todo) => (
              <div key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo._id, todo.completed)}
                  className="todo-checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <TodoApp />
    </AuthProvider>
  )
}

export default App

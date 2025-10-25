import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import SearchBar from './components/SearchBar';
import StatsPanel from './components/StatsPanel';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, text: 'Reactを学ぶ', completed: false, priority: 'medium', createdAt: new Date().toISOString() },
      { id: 2, text: 'Todoアプリを作る', completed: true, priority: 'high', createdAt: new Date().toISOString() },
      { id: 3, text: 'プロジェクトを完成させる', completed: false, priority: 'low', createdAt: new Date().toISOString() }
    ];
  });

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // ローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode.toString());
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
  }, [isDarkMode]);

  const addTodo = (text, priority = 'medium') => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      priority: priority,
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const updateTodoPriority = (id, priority) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, priority: priority } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const toggleAllTodos = () => {
    const allCompleted = todos.every(todo => todo.completed);
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })));
  };

  // フィルタリングとソート
  const filteredTodos = todos.filter(todo => {
    const matchesFilter = filter === 'all' || 
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed) ||
      (filter === 'high' && todo.priority === 'high') ||
      (filter === 'medium' && todo.priority === 'medium') ||
      (filter === 'low' && todo.priority === 'low');
    
    const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'alphabetical':
        return a.text.localeCompare(b.text);
      case 'created':
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  return (
    <div className={`App ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="App-header">
        <div className="header-content">
          <div className="header-left">
            <h1>📝 Todo App</h1>
            <p>タスクを管理して、生産性を向上させましょう！</p>
          </div>
          <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
      </header>
      
      <main className="App-main">
        <StatsPanel todos={todos} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <AddTodo onAdd={addTodo} />
        <FilterBar 
          filter={filter} 
          setFilter={setFilter} 
          sortBy={sortBy}
          setSortBy={setSortBy}
          todos={todos}
          onClearCompleted={clearCompleted}
          onToggleAll={toggleAllTodos}
        />
        <TodoList 
          todos={filteredTodos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo}
          onEdit={editTodo}
          onUpdatePriority={updateTodoPriority}
        />
      </main>
    </div>
  );
}

export default App;

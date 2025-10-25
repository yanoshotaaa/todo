import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit, onUpdatePriority }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing) {
      onEdit(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '🟡';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return '今日';
    } else if (diffDays === 2) {
      return '昨日';
    } else if (diffDays <= 7) {
      return `${diffDays - 1}日前`;
    } else {
      return date.toLocaleDateString('ja-JP');
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass(todo.priority)}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        
        <div className="todo-main">
          <div className="todo-text-container">
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyPress={handleKeyPress}
                onBlur={handleEdit}
                className="edit-input"
                autoFocus
              />
            ) : (
              <span className="todo-text">{todo.text}</span>
            )}
          </div>
          
          <div className="todo-meta">
            <span className="priority-indicator" title={`優先度: ${todo.priority}`}>
              {getPriorityIcon(todo.priority)}
            </span>
            <span className="created-date" title={`作成日: ${new Date(todo.createdAt).toLocaleString('ja-JP')}`}>
              {formatDate(todo.createdAt)}
            </span>
          </div>
        </div>
      </div>
      
      <div className="todo-actions">
        <div className="priority-dropdown">
          <select
            value={todo.priority}
            onChange={(e) => onUpdatePriority(todo.id, e.target.value)}
            className="priority-select"
            title="優先度を変更"
          >
            <option value="high">🔴 高</option>
            <option value="medium">🟡 中</option>
            <option value="low">🟢 低</option>
          </select>
        </div>
        
        <button
          onClick={handleEdit}
          className="edit-button"
          title={isEditing ? '保存' : '編集'}
        >
          {isEditing ? '💾' : '✏️'}
        </button>
        
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-button"
          title="タスクを削除"
        >
          🗑️
        </button>
      </div>
    </li>
  );
};

export default TodoItem;

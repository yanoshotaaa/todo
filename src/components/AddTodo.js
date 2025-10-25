import React, { useState } from 'react';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), priority);
      setText('');
      setPriority('medium');
      setIsExpanded(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`add-todo-form ${isExpanded ? 'expanded' : ''}`}>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            onKeyPress={handleKeyPress}
            placeholder="新しいタスクを入力してください..."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            ➕ 追加
          </button>
        </div>
        
        {isExpanded && (
          <div className="priority-selector">
            <label>優先度:</label>
            <div className="priority-options">
              <label className={`priority-option ${priority === 'high' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="priority"
                  value="high"
                  checked={priority === 'high'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                <span className="priority-high">🔴 高</span>
              </label>
              <label className={`priority-option ${priority === 'medium' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="priority"
                  value="medium"
                  checked={priority === 'medium'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                <span className="priority-medium">🟡 中</span>
              </label>
              <label className={`priority-option ${priority === 'low' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="priority"
                  value="low"
                  checked={priority === 'low'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                <span className="priority-low">🟢 低</span>
              </label>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddTodo;

import React from 'react';

const FilterBar = ({ filter, setFilter, sortBy, setSortBy, todos, onClearCompleted, onToggleAll }) => {
  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="filter-bar">
      <div className="filter-controls">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            すべて ({todos.length})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            未完了 ({activeCount})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            完了済み ({completedCount})
          </button>
        </div>

        <div className="priority-filters">
          <button
            className={`priority-btn high ${filter === 'high' ? 'active' : ''}`}
            onClick={() => setFilter('high')}
            title="高優先度"
          >
            🔴 高
          </button>
          <button
            className={`priority-btn medium ${filter === 'medium' ? 'active' : ''}`}
            onClick={() => setFilter('medium')}
            title="中優先度"
          >
            🟡 中
          </button>
          <button
            className={`priority-btn low ${filter === 'low' ? 'active' : ''}`}
            onClick={() => setFilter('low')}
            title="低優先度"
          >
            🟢 低
          </button>
        </div>
      </div>

      <div className="sort-controls">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="created">作成日順</option>
          <option value="priority">優先度順</option>
          <option value="alphabetical">アルファベット順</option>
        </select>

        <div className="bulk-actions">
          <button
            onClick={onToggleAll}
            className="bulk-btn toggle-all"
            title="すべてのタスクを切り替え"
          >
            {todos.every(todo => todo.completed) ? '☐' : '☑'} すべて
          </button>
          {completedCount > 0 && (
            <button
              onClick={onClearCompleted}
              className="bulk-btn clear-completed"
              title="完了済みタスクを削除"
            >
              🗑️ 完了済みを削除
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;

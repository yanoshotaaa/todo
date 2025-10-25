import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onEdit, onUpdatePriority }) => {
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>まだタスクがありません</h3>
          <p>上のフォームから新しいタスクを追加してください</p>
          <div className="empty-suggestions">
            <p>💡 ヒント:</p>
            <ul>
              <li>優先度を設定してタスクを整理しましょう</li>
              <li>検索機能でタスクを素早く見つけられます</li>
              <li>フィルター機能でタスクを分類できます</li>
            </ul>
          </div>
        </div>
      ) : (
        <>
          <div className="list-header">
            <div className="list-stats">
              <span className="stats-text">
                表示中: {todos.length}件
                {completedCount > 0 && ` (完了: ${completedCount}件)`}
              </span>
            </div>
          </div>
          
          <ul className="todo-items">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
                onUpdatePriority={onUpdatePriority}
              />
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default TodoList;

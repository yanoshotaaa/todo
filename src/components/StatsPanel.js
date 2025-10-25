import React from 'react';

const StatsPanel = ({ todos }) => {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  const priorityStats = {
    high: todos.filter(todo => todo.priority === 'high').length,
    medium: todos.filter(todo => todo.priority === 'medium').length,
    low: todos.filter(todo => todo.priority === 'low').length
  };

  const getMotivationalMessage = () => {
    if (completionRate === 100 && totalTodos > 0) {
      return "🎉 素晴らしい！すべてのタスクが完了しました！";
    } else if (completionRate >= 75) {
      return "🔥 順調です！あと少しで完了です！";
    } else if (completionRate >= 50) {
      return "💪 半分まで来ました！頑張りましょう！";
    } else if (completionRate >= 25) {
      return "🚀 良いスタートです！継続していきましょう！";
    } else if (totalTodos > 0) {
      return "📝 タスクを始めましょう！一歩ずつ進んでいきます！";
    } else {
      return "✨ 新しいタスクを追加して、生産性を向上させましょう！";
    }
  };

  return (
    <div className="stats-panel">
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <div className="stat-number">{totalTodos}</div>
            <div className="stat-label">総タスク数</div>
          </div>
        </div>

        <div className="stat-card active">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-number">{activeTodos}</div>
            <div className="stat-label">未完了</div>
          </div>
        </div>

        <div className="stat-card completed">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-number">{completedTodos}</div>
            <div className="stat-label">完了済み</div>
          </div>
        </div>

        <div className="stat-card progress">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-number">{completionRate}%</div>
            <div className="stat-label">完了率</div>
          </div>
        </div>
      </div>

      <div className="priority-breakdown">
        <h4>優先度別タスク</h4>
        <div className="priority-stats">
          <div className="priority-stat high">
            <span className="priority-dot">🔴</span>
            <span className="priority-label">高: {priorityStats.high}</span>
          </div>
          <div className="priority-stat medium">
            <span className="priority-dot">🟡</span>
            <span className="priority-label">中: {priorityStats.medium}</span>
          </div>
          <div className="priority-stat low">
            <span className="priority-dot">🟢</span>
            <span className="priority-label">低: {priorityStats.low}</span>
          </div>
        </div>
      </div>

      <div className="motivational-message">
        <p>{getMotivationalMessage()}</p>
      </div>
    </div>
  );
};

export default StatsPanel;

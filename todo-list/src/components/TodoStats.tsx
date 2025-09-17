import { useTodo } from "../hooks/useTodo";

export default function TodoStats() {
    const { getStats } = useTodo();
    const { total, active, completed } = getStats();

    return (
        <div className="todo-stats">
            <div className="stats-grid">
                <div className="stat-item">
                    <span className="stat-number">{total}</span>
                    <span className="stat-label">Total</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">{active}</span>
                    <span className="stat-label">Active</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">{completed}</span>
                    <span className="stat-label">Completed</span>
                </div>
            </div>
            {total > 0 && (
                <div className="progress-bar">
                    <div 
                        className="progress-fill" 
                        style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                    />
                </div>
            )}
        </div>
    );
}

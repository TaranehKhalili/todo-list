import { useTodo } from "../hooks/useTodo";

export default function TodoFilter() {
    const { setFilter, state, clearCompleted } = useTodo();

    return (
        <div className="todo-filter">
            <div className="filter-buttons">
                <button
                    type="button"
                    className={`filter-button ${state.filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    type="button"
                    className={`filter-button ${state.filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Active
                </button>
                <button
                    type="button"
                    className={`filter-button ${state.filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed
                </button>
            </div>
            <button
                type="button"
                className="clear-completed-button"
                onClick={clearCompleted}
                disabled={state.todos.filter(todo => todo.completed).length === 0}
            >
                Clear Completed
            </button>
        </div>
    );
}

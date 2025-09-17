import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export default function TodoInput() {
    const [text, setText] = useState("");
    const { addTodo, state } = useTodo();
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            addTodo(text);
            setText('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <form className="todo-input" onSubmit={handleSubmit}>
            <div className="input-group">
                <input 
                    type="text" 
                    value={text} 
                    onChange={e => setText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="What needs to be done?" 
                    className="todo-input-field"
                    disabled={state.isLoading}
                />
                <button 
                    type="submit" 
                    className="add-button"
                    disabled={!text.trim() || state.isLoading}
                >
                    {state.isLoading ? 'Adding...' : 'Add Todo'}
                </button>
            </div>
            {state.error && (
                <div className="error-message">
                    {state.error}
                </div>
            )}
        </form>
    );
}
import { useState } from "react";
import { useTodo } from "../hooks/useTodo";
import type { TodoItem } from "../types/todo";

export default function TodoList() {
	const { getFilteredTodos, editTodo, deleteTodo, toggleTodo, state } = useTodo();
	const [editedItem, setEditedItem] = useState<TodoItem | null>(null);
	const todos = getFilteredTodos();

	const handleSave = () => {
		if (editedItem) {
			editTodo(editedItem.id, editedItem.text, editedItem.completed);
			setEditedItem(null);
		}
	};

	const handleCancel = () => {
		setEditedItem(null);
	};

	const handleToggle = (id: string) => {
		if (editedItem?.id === id) {
			setEditedItem(prev => prev ? { ...prev, completed: !prev.completed } : null);
		} else {
			toggleTodo(id);
		}
	};

	const handleTextChange = (id: string, text: string) => {
		setEditedItem(prev => prev?.id === id ? { ...prev, text } : null);
	};

	if (state.isLoading) {
		return <div className="loading">Loading todos...</div>;
	}

	if (todos.length === 0) {
		return (
			<div className="empty-state">
				<p>No todos found. Add one above to get started!</p>
			</div>
		);
	}

	return (
		<div className="todo-list-container">
			<ul className="todo-list">
				{todos.map((item) => {
					const isEditing = editedItem?.id === item.id;
					const currentItem = isEditing && editedItem ? editedItem : item;

					return (
						<li key={item.id} className={`todo-item ${item.completed ? 'completed' : ''}`}>
							<div className="todo-content">
								<input
									type="checkbox"
									checked={currentItem.completed}
									onChange={() => handleToggle(item.id)}
									className="todo-checkbox"
								/>

								<input
									type="text"
									value={currentItem.text}
									disabled={!isEditing}
									onChange={(e) => handleTextChange(item.id, e.target.value)}
									className={`todo-text ${isEditing ? 'editing' : ''}`}
								/>

								<div className="todo-actions">
									{isEditing ? (
										<>
											<button
												type="button"
												onClick={handleSave}
												className="save-button"
												disabled={!currentItem.text.trim()}
											>
												Save
											</button>
											<button 
												type="button" 
												onClick={handleCancel}
												className="cancel-button"
											>
												Cancel
											</button>
										</>
									) : (
										<>
											<button 
												type="button" 
												onClick={() => setEditedItem(item)}
												className="edit-button"
											>
												Edit
											</button>
											<button 
												type="button" 
												onClick={() => deleteTodo(item.id)}
												className="delete-button"
											>
												Delete
											</button>
										</>
									)}
								</div>
							</div>
							<div className="todo-meta">
								<span className="created-at">
									Created: {new Date(item.createdAt).toLocaleDateString()}
								</span>
								{item.updatedAt.getTime() !== item.createdAt.getTime() && (
									<span className="updated-at">
										Updated: {new Date(item.updatedAt).toLocaleDateString()}
									</span>
								)}
							</div>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

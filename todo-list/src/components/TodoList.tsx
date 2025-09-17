import type { TodoItem } from "../App";

export default function TodoList({todos}: {todos: TodoItem[]}) {
    return (
        <ul>
            {todos.map(item => <li>{item.text}</li>)}
        </ul>
    )
}
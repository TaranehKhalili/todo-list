import { useState } from "react";

export default function TodoInput({onAddTodo}:{ onAddTodo: (text:string) => void}) {
    const  [text, setText] = useState("");
    
    const addTodo = () => {
        onAddTodo(text)
        setText('')
    }

    return (
        <div>
            <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="Enter a new todo" />
            <button type="button" onClick={addTodo}>Add Todo</button>
        </div>
    )
}
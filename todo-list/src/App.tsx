import { useState } from 'react';
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import { generateID } from './utils/utils';

export type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<TodoItem[]>([])


  const handleAddTodo = (text: string) => {
    setTodos([...todos, {id: generateID(), text, completed: false }])
  }

  return (
    <>
      <TodoInput onAddTodo={handleAddTodo} />
      <TodoList todos={todos}/>
    </>
  )
}

export default App

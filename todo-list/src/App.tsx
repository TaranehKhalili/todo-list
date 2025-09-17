import "./App.css";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import TodoStats from "./components/TodoStats";
import { TodoProvider } from "./context/TodoContext";

function App() {
	return (
		<TodoProvider>
			<div className="app">
				<header className="app-header">
					<h1> Todo App</h1>
				</header>
				<main className="app-main">
					<TodoInput />
					<TodoFilter />
					<TodoStats />
					<TodoList />
				</main>
			</div>
		</TodoProvider>
	);
}

export default App;

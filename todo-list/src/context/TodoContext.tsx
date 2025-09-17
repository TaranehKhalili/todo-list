import { useReducer } from 'react';
import type { ReactNode } from 'react';
import { generateID } from '../utils/utils';
import type { TodoItem, TodoState, TodoAction } from '../types/todo';
import { TodoContext } from './TodoContextDefinition';

// Initial State
const initialState: TodoState = {
  todos: [],
  filter: 'all',
  isLoading: false,
  error: null,
};

// Reducer
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: TodoItem = {
        id: generateID(),
        text: action.payload.text,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return {
        ...state,
        todos: [...state.todos, newTodo],
        error: null,
      };
    }

    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                text: action.payload.text,
                completed: action.payload.completed,
                updatedAt: new Date(),
              }
            : todo
        ),
        error: null,
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
        error: null,
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                completed: !todo.completed,
                updatedAt: new Date(),
              }
            : todo
        ),
        error: null,
      };

    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload.filter,
      };

    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter((todo) => !todo.completed),
        error: null,
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload.isLoading,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload.error,
        isLoading: false,
      };

    case 'LOAD_TODOS':
      return {
        ...state,
        todos: action.payload.todos,
        isLoading: false,
        error: null,
      };

    default:
      return state;
  }
}

// Context Type
export interface TodoContextType {
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
  // Helper functions
  addTodo: (text: string) => void;
  editTodo: (id: string, text: string, completed: boolean) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  setFilter: (filter: 'all' | 'active' | 'completed') => void;
  clearCompleted: () => void;
  getFilteredTodos: () => TodoItem[];
  getStats: () => { total: number; active: number; completed: number };
}

// Provider Component
interface TodoProviderProps {
  children: ReactNode;
}

export function TodoProvider({ children }: TodoProviderProps) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Helper functions
  const addTodo = (text: string) => {
    if (text.trim()) {
      dispatch({ type: 'ADD_TODO', payload: { text: text.trim() } });
    }
  };

  const editTodo = (id: string, text: string, completed: boolean) => {
    dispatch({ type: 'EDIT_TODO', payload: { id, text: text.trim(), completed } });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: { id } });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: { id } });
  };

  const setFilter = (filter: 'all' | 'active' | 'completed') => {
    dispatch({ type: 'SET_FILTER', payload: { filter } });
  };

  const clearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  };

  const getFilteredTodos = (): TodoItem[] => {
    switch (state.filter) {
      case 'active':
        return state.todos.filter((todo) => !todo.completed);
      case 'completed':
        return state.todos.filter((todo) => todo.completed);
      default:
        return state.todos;
    }
  };

  const getStats = () => {
    const total = state.todos.length;
    const completed = state.todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    return { total, active, completed };
  };

  const value: TodoContextType = {
    state,
    dispatch,
    addTodo,
    editTodo,
    deleteTodo,
    toggleTodo,
    setFilter,
    clearCompleted,
    getFilteredTodos,
    getStats,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}


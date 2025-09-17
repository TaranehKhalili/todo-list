import { createContext } from 'react';
import type { TodoContextType } from './TodoContext';

export const TodoContext = createContext<TodoContextType | undefined>(undefined);

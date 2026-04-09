import { useState, useCallback, useEffect } from 'react';

export type Priority = 'low' | 'medium' | 'high';
export type Category = 'personal' | 'work' | 'shopping' | 'health';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: Date;
  dueDate?: Date;
}

const STORAGE_KEY = 'taskflow-todos';

const defaultTodos: Todo[] = [
  { id: '1', text: 'Review quarterly sales report', completed: false, priority: 'high', category: 'work', createdAt: new Date('2025-04-07'), dueDate: new Date('2025-04-10') },
  { id: '2', text: 'Buy groceries for the week', completed: false, priority: 'medium', category: 'shopping', createdAt: new Date('2025-04-08') },
  { id: '3', text: 'Morning run — 5K', completed: true, priority: 'low', category: 'health', createdAt: new Date('2025-04-08') },
  { id: '4', text: 'Call dentist for appointment', completed: false, priority: 'medium', category: 'personal', createdAt: new Date('2025-04-06'), dueDate: new Date('2025-04-12') },
  { id: '5', text: 'Prepare slide deck for Monday standup', completed: false, priority: 'high', category: 'work', createdAt: new Date('2025-04-08'), dueDate: new Date('2025-04-11') },
  { id: '6', text: 'Read 30 pages of "Atomic Habits"', completed: true, priority: 'low', category: 'personal', createdAt: new Date('2025-04-07') },
  { id: '7', text: 'Pick up dry cleaning', completed: false, priority: 'low', category: 'personal', createdAt: new Date('2025-04-09') },
  { id: '8', text: 'Yoga class at 6 PM', completed: false, priority: 'medium', category: 'health', createdAt: new Date('2025-04-09'), dueDate: new Date('2025-04-09') },
];

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((t: any) => ({
        ...t,
        createdAt: new Date(t.createdAt),
        dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
      }));
    }
  } catch {}
  return defaultTodos;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text: string, priority: Priority, category: Category, dueDate?: Date) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      category,
      createdAt: new Date(),
      dueDate,
    };
    setTodos(prev => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id: string, text: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted };
}

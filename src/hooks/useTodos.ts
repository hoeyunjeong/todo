import { useState, useCallback } from 'react';
import type { Todo, FilterType } from '../types/todo';

const STORAGE_KEY = 'todos';

function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterType>('all');

  const update = useCallback((next: Todo[]) => {
    setTodos(next);
    saveTodos(next);
  }, []);

  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    update([
      ...todos,
      { id: crypto.randomUUID(), text: trimmed, completed: false, createdAt: Date.now() },
    ]);
  }, [todos, update]);

  const toggleTodo = useCallback((id: string) => {
    update(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [todos, update]);

  const deleteTodo = useCallback((id: string) => {
    update(todos.filter(t => t.id !== id));
  }, [todos, update]);

  const editTodo = useCallback((id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      update(todos.filter(t => t.id !== id));
      return;
    }
    update(todos.map(t => t.id === id ? { ...t, text: trimmed } : t));
  }, [todos, update]);

  const clearCompleted = useCallback(() => {
    update(todos.filter(t => !t.completed));
  }, [todos, update]);

  const toggleAll = useCallback(() => {
    const allDone = todos.every(t => t.completed);
    update(todos.map(t => ({ ...t, completed: !allDone })));
  }, [todos, update]);

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return {
    todos: filtered,
    totalCount: todos.length,
    activeCount,
    completedCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
  };
}

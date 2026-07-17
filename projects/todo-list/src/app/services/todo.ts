import { Injectable, signal } from '@angular/core';

export interface TodoItem {
  text: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly defaultTodos: TodoItem[] = [
    { text: '學 Angular', completed: false },
    { text: '做 Todo List', completed: false },
  ];

  readonly todos = signal<TodoItem[]>([...this.defaultTodos]);

  constructor() {
    this.loadFromLocalStorage();
  }

  addTodo(text: string): void {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    this.todos.update((list) => [
      ...list,
      {
        text: trimmedText,
        completed: false,
      },
    ]);

    this.saveToLocalStorage();
  }

  deleteTodo(index: number): void {
    this.todos.update((list) => list.filter((_, i) => i !== index));
    this.saveToLocalStorage();
  }

  toggleTodo(index: number): void {
    this.todos.update((list) =>
      list.map((todo, i) => (i === index ? { ...todo, completed: !todo.completed } : todo))
    );
    this.saveToLocalStorage();
  }

  private loadFromLocalStorage(): void {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
      return;
    }

    const saved = window.localStorage.getItem('todos');
    if (!saved) {
      return;
    }

    try {
      const parsed = JSON.parse(saved) as unknown;

      if (Array.isArray(parsed) && parsed.every(isTodoItem)) {
        this.todos.set(parsed);
      } else {
        this.todos.set([...this.defaultTodos]);
      }
    } catch {
      this.todos.set([...this.defaultTodos]);
    }
  }

  private saveToLocalStorage(): void {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
      return;
    }

    window.localStorage.setItem('todos', JSON.stringify(this.todos()));
  }
}

function isTodoItem(value: unknown): value is TodoItem {
  return (
    typeof value === 'object' &&
    value !== null &&
    'text' in value &&
    typeof (value as TodoItem).text === 'string' &&
    'completed' in value &&
    typeof (value as TodoItem).completed === 'boolean'
  );
}
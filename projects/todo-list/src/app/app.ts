import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
})
export class App {
  newTodo = '';

  todos = signal<Todo[]>([
    { text: '學 Angular', completed: false },
    { text: '做 Todo List', completed: false }
  ]);

  addTodo() {
    if (!this.newTodo.trim()) return;

    this.todos.update(list => [
      ...list,
      { text: this.newTodo, completed: false }
    ]);

    this.saveToLocalStorage();

    this.newTodo = '';
  }

  deleteTodo(index: number) {
    this.todos.update(list =>
      list.filter((_, i) => i !== index)
    );

    this.saveToLocalStorage();
  }

  toggleTodo(index: number) {
    this.todos.update(list =>
      list.map((todo, i) =>
        i === index
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

    this.saveToLocalStorage();
  }

  ngOnInit() {
    const saved = localStorage.getItem('todos');

    if (saved) {
      this.todos.set(JSON.parse(saved));
    }
  }

  saveToLocalStorage() {
    localStorage.setItem(
      'todos',
      JSON.stringify(this.todos())
    );
  }
}
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoInput } from './components/todo-input/todo-input';
import { TodoList } from './components/todo-list/todo-list';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    TodoInput,
    TodoList
    ],
  templateUrl: './app.html',
})
export class App {
  newTodo = '';

  todos = signal<Todo[]>([
    { text: '學 Angular', completed: false },
    { text: '做 Todo List', completed: false }
  ]);

  addTodo(text: string) {

    if (!text.trim()) return;
  
    this.todos.update(list => [
      ...list,
      {
        text,
        completed: false
      }
    ]);
  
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

  deleteTodo(index: number) {
    this.todos.update(list =>
      list.filter((_, i) => i !== index)
    );
  
    this.saveToLocalStorage();
  }
}
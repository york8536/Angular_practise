import { Component } from '@angular/core';
import { TodoInput } from './components/todo-input/todo-input';
import { TodoList } from './components/todo-list/todo-list';
import { TodoItem, TodoService } from './services/todo';

@Component({
  selector: 'app-root',
  imports: [TodoInput, TodoList],
  templateUrl: './app.html',
})
export class App {
  constructor(private todoService: TodoService) {}

  get todos(): TodoItem[] {
    return this.todoService.todos();
  }

  addTodo(text: string): void {
    this.todoService.addTodo(text);
  }

  deleteTodo(index: number): void {
    this.todoService.deleteTodo(index);
  }

  toggleTodo(index: number): void {
    this.todoService.toggleTodo(index);
  }
}
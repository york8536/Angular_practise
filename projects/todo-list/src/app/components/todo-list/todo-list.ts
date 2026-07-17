import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TodoItem } from '../../services/todo';



@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
})
export class TodoList {
  @Input()
  todos: TodoItem[] = [];

  @Output()
  delete = new EventEmitter<number>();

  @Output()
  toggle = new EventEmitter<number>();

  deleteTodo(index: number): void {
    this.delete.emit(index);
  }

  toggleTodo(index: number): void {
    this.toggle.emit(index);
  }
}
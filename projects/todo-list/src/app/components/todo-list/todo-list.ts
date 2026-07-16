import { Component, Input, Output, EventEmitter } from '@angular/core';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

  @Input()
  todos: Todo[] = [];


  @Output()
  delete = new EventEmitter<number>();


  @Output()
  toggle = new EventEmitter<number>();


  deleteTodo(index: number) {
    this.delete.emit(index);
  }


  toggleTodo(index: number) {
    this.toggle.emit(index);
  }
}
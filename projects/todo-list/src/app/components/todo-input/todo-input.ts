import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  imports: [FormsModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css',
})
export class TodoInput {

  newTodo = '';

  @Output()
  add = new EventEmitter<string>();

  addTodo() {

    if (!this.newTodo.trim()) return;

    this.add.emit(this.newTodo);

    this.newTodo = '';
  }
}
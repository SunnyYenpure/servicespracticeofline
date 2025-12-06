import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  todoarr: Array<Itodo> = [];
  constructor(private _todoservice: TodoService) {}
  ngOnInit(): void {
    this._todoservice.fetchalldata().subscribe((res) => {
      console.log(res);
      this.todoarr = res;
    });
  }
}









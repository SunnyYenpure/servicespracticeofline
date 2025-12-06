import { Component, OnInit } from '@angular/core';
import { Todoservice } from '../../services/todo1.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
  styleUrls: ['./todo1-list.component.scss'],
})
export class Todo1ListComponent implements OnInit {
  todoarr1: Array<Itodo> = [];
  constructor(private _todoservice: Todoservice) {}

  ngOnInit(): void {
    this._todoservice.fetchalldata().subscribe((res) => {
      console.log(res);
      this.todoarr1 = res;
    });
  }
}

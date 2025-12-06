import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todoarr: Array<Itodo> = [
    {
      todoitem: 'javascript',
      todoid: '123',
    },
    {
      todoitem: 'sass',
      todoid: '124',
    },
  ];

  fetchalldata() {
    return of(this.todoarr);
  }
}

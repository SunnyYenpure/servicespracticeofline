import { of } from 'rxjs';
import { Itodo } from '../model/todo';
import { Injectable } from '@angular/core';
@Injectable({
    providedIn:'root'
})
export class Todoservice {
  todoarr1: Array<Itodo> = [
    {
      todoitem: 'Iphone',
      todoid: '123',
    },
    {
      todoitem: 'samsung',
      todoid: '124',
    },
    {
      todoitem: 'OnePlus',
      todoid: '125',
    },
  ];

  fetchalldata(){
    return of(this.todoarr1)
  }
}

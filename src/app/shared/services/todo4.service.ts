import { of } from 'rxjs';
import { Itodo } from '../model/todo';
import { Injectable } from '@angular/core';
@Injectable({
    providedIn:'root'
})
export class Todoservice {
  todoArray: Array<Itodo> = [
    {
      todoitem: 'kabbadi',
      todoid: '123',
    },
    {
      todoitem: 'Cricket',
      todoid: '124',
    },
    {
      todoitem: 'football',
      todoid: '125',
    },
    {
      todoitem: 'wrestling',
      todoid: '126',
    },
  ];
  fetchalldata(){
    return of(this.todoArray)
  }
}

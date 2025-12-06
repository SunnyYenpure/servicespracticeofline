import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { of } from 'rxjs';


@Injectable({
    providedIn:'root'
})
export class Todoservice {
  todoarr2: Array<Itodo> = [
    {
      todoitem: 'BMW',
      todoid: '123',
    },
    {
      todoitem: 'Mercedes-Benz',
      todoid: '124',
    },
    {
      todoitem: 'Audi',
      todoid: '125',
    },
    {
      todoitem: 'Lexus',
      todoid: '126',
    },
  ];

  fetalldata(){
    return of(this.todoarr2)
  }
}

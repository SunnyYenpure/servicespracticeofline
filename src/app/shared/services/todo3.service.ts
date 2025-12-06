import { of } from 'rxjs';
import { Itodo } from '../model/todo';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})

export class Todoservice {
  todoaaray: Array<Itodo> = [
    {
      todoitem: 'Virat Kohli',
      todoid: '123',
    },
    {
      todoitem: 'Cristiano Ronaldo',
      todoid: '124',
    },
    {
      todoitem: 'Jasprit Bumrah',
      todoid: '125',
    },
    {
      todoitem: 'Deepak Niwas Hooda',
      todoid: '126',
    },
  ];
  fetchalldata(){
    return of(this.todoaaray)
  }
}

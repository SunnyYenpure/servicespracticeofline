import { Component, OnInit } from '@angular/core';
import { Todoservice } from '../../services/todo3.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo4-list',
  templateUrl: './todo4-list.component.html',
  styleUrls: ['./todo4-list.component.scss']
})
export class Todo4ListComponent implements OnInit {
todoaaray:Array<Itodo>=[]
  constructor(private _todoservice:Todoservice) { }

  ngOnInit(): void {
    this._todoservice.fetchalldata().subscribe((res)=>{
      console.log(res);
      this.todoaaray=res
      
    })
  }

}

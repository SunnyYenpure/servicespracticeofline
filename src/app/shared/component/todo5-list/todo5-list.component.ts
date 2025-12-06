import { Component, OnInit } from '@angular/core';
import { Todoservice } from '../../services/todo4.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo5-list',
  templateUrl: './todo5-list.component.html',
  styleUrls: ['./todo5-list.component.scss']
})
export class Todo5ListComponent implements OnInit {
todoArray:Array<Itodo>=[]
  constructor(private _todoservice:Todoservice) { }

  ngOnInit(): void {
    this._todoservice.fetchalldata().subscribe((res)=>{
      console.log(res);
      this.todoArray=res
      
    })
  }

}

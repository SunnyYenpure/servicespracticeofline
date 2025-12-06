import { Component, OnInit } from '@angular/core';
import { Todoservice } from '../../services/todo2.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo3-list',
  templateUrl: './todo3-list.component.html',
  styleUrls: ['./todo3-list.component.scss']
})
export class Todo3ListComponent implements OnInit {
todoarr2:Array<Itodo>=[]
  constructor(private _todoservice:Todoservice) { }

  ngOnInit(): void {
    this._todoservice.fetalldata().subscribe((res)=>{
      console.log(res);
      this.todoarr2=res
      
    })
  }

}

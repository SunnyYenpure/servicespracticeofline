import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { Todo1ListComponent } from './shared/component/todo1-list/todo1-list.component';
import { Todo1FormComponent } from './shared/component/todo1-form/todo1-form.component';
import { Todo3ListComponent } from './shared/component/todo3-list/todo3-list.component';
import { Todo3FormComponent } from './shared/component/todo3-form/todo3-form.component';
import { Todo4ListComponent } from './shared/component/todo4-list/todo4-list.component';
import { Todo4FormComponent } from './shared/component/todo4-form/todo4-form.component';
import { Todo5ListComponent } from './shared/component/todo5-list/todo5-list.component';
import { Todo5FormComponent } from './shared/component/todo5-form/todo5-form.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoListComponent,
    TodoFormComponent,
    Todo1ListComponent,
    Todo1FormComponent,
    Todo3ListComponent,
    Todo3FormComponent,
    Todo4ListComponent,
    Todo4FormComponent,
    Todo5ListComponent,
    Todo5FormComponent,
   
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo5ListComponent } from './todo5-list.component';

describe('Todo5ListComponent', () => {
  let component: Todo5ListComponent;
  let fixture: ComponentFixture<Todo5ListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo5ListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo5ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

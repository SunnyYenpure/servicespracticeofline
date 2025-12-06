import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo5FormComponent } from './todo5-form.component';

describe('Todo5FormComponent', () => {
  let component: Todo5FormComponent;
  let fixture: ComponentFixture<Todo5FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo5FormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo5FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

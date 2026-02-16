import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeRubriqueComponent } from './type-rubrique.component';

describe('TypeRubriqueComponent', () => {
  let component: TypeRubriqueComponent;
  let fixture: ComponentFixture<TypeRubriqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TypeRubriqueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypeRubriqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensComponent } from './sens.component';

describe('SensComponent', () => {
  let component: SensComponent;
  let fixture: ComponentFixture<SensComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SensComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

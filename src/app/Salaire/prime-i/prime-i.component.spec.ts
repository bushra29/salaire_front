import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeIComponent } from './prime-i.component';

describe('PrimeIComponent', () => {
  let component: PrimeIComponent;
  let fixture: ComponentFixture<PrimeIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrimeIComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimeIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

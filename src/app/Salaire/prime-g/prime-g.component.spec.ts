import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeGComponent } from './prime-g.component';

describe('PrimeGComponent', () => {
  let component: PrimeGComponent;
  let fixture: ComponentFixture<PrimeGComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrimeGComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimeGComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

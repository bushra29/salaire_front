import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrilleFiscaleComponent } from './grille-fiscale.component';

describe('GrilleFiscaleComponent', () => {
  let component: GrilleFiscaleComponent;
  let fixture: ComponentFixture<GrilleFiscaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GrilleFiscaleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrilleFiscaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

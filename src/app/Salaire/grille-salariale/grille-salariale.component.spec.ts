import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrilleSalarialeComponent } from './grille-salariale.component';

describe('GrilleSalarialeComponent', () => {
  let component: GrilleSalarialeComponent;
  let fixture: ComponentFixture<GrilleSalarialeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GrilleSalarialeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrilleSalarialeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

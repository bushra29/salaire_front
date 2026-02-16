import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituationMComponent } from './situation-m.component';

describe('SituationMComponent', () => {
  let component: SituationMComponent;
  let fixture: ComponentFixture<SituationMComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SituationMComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SituationMComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

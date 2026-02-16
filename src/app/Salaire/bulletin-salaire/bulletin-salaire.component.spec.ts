import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulletinSalaireComponent } from './bulletin-salaire.component';

describe('BulletinSalaireComponent', () => {
  let component: BulletinSalaireComponent;
  let fixture: ComponentFixture<BulletinSalaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BulletinSalaireComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BulletinSalaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

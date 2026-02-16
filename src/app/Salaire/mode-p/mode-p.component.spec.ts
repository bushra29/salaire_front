import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModePComponent } from './mode-p.component';

describe('ModePComponent', () => {
  let component: ModePComponent;
  let fixture: ComponentFixture<ModePComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModePComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModePComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

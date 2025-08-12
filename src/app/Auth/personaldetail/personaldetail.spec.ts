import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Personaldetail } from './personaldetail';

describe('Personaldetail', () => {
  let component: Personaldetail;
  let fixture: ComponentFixture<Personaldetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Personaldetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Personaldetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

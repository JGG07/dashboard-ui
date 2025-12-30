import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mercadeo } from './mercadeo';

describe('Mercadeo', () => {
  let component: Mercadeo;
  let fixture: ComponentFixture<Mercadeo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mercadeo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mercadeo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

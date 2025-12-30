import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReasonsDonut } from './reasons-donut';

describe('ReasonsDonut', () => {
  let component: ReasonsDonut;
  let fixture: ComponentFixture<ReasonsDonut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReasonsDonut]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReasonsDonut);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

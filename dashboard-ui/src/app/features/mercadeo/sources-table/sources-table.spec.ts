import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SourcesTable } from './sources-table';

describe('SourcesTable', () => {
  let component: SourcesTable;
  let fixture: ComponentFixture<SourcesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SourcesTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SourcesTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

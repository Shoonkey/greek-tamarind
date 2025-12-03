import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DotHideoutFileStep } from './dot-hideout-file';

describe('DotHideoutFileStep', () => {
  let component: DotHideoutFileStep;
  let fixture: ComponentFixture<DotHideoutFileStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DotHideoutFileStep],
    }).compileComponents();

    fixture = TestBed.createComponent(DotHideoutFileStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

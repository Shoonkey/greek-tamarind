import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicHideoutDataStep } from './basic-hideout-data';

describe('BasicHideoutDataStep', () => {
  let component: BasicHideoutDataStep;
  let fixture: ComponentFixture<BasicHideoutDataStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicHideoutDataStep],
    }).compileComponents();

    fixture = TestBed.createComponent(BasicHideoutDataStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

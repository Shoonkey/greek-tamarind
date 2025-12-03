import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TagSelectionStep } from './tag-selection';

describe('TagSelectionStep', () => {
  let component: TagSelectionStep;
  let fixture: ComponentFixture<TagSelectionStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagSelectionStep],
    }).compileComponents();

    fixture = TestBed.createComponent(TagSelectionStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

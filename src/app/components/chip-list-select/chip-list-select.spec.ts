import { ComponentRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChipListSelect } from './chip-list-select';

describe('ChipListSelect', () => {
  let component: ChipListSelect;
  let componentRef: ComponentRef<ChipListSelect>;
  let fixture: ComponentFixture<ChipListSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChipListSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(ChipListSelect);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;

    componentRef.setInput('mode', 'single-group');
    componentRef.setInput('label', 'Example');
    componentRef.setInput('required', false);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

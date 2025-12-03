import { Component, input, model, OnInit } from '@angular/core';
import { MatChipSelectionChange, MatChipsModule } from '@angular/material/chips';
import { FormValueControl } from '@angular/forms/signals';

export interface ChipListSelectOption {
  label: string;
  value: string;
}

interface ChipListSelectGroup {
  name: string;
  items: ChipListSelectOption[];
}

type ChipListSelectType = 'single-group' | 'multiple-group';

@Component({
  selector: 'app-chip-list-select',
  imports: [MatChipsModule],
  templateUrl: './chip-list-select.html',
  styleUrl: './chip-list-select.scss',
})
export class ChipListSelect implements OnInit, FormValueControl<string[]> {
  mode = input.required<ChipListSelectType>();
  groups = input<ChipListSelectGroup[]>();
  items = input<ChipListSelectOption[]>();
  label = input.required<string>();

  // Properties for form signals integration
  value = model<string[]>([]);
  touched = model<boolean>(false);
  required = input.required<boolean>();
  disabled = input<boolean>(false);

  ngOnInit() {
    if (this.mode() === 'single-group' && this.groups())
      throw new Error(
        "Invalid component configuration: can't have `groups` be defined in single-group mode",
      );

    if (this.mode() === 'multiple-group' && this.items())
      throw new Error(
        "Invalid component configuration: can't have `items` be defined in multiple-group mode",
      );
  }

  handleSelection({ value, isSelected }: { value: string; isSelected: boolean }) {
    if (isSelected) {
      this.value.update((selectedIds) => {
        const itemIdx = selectedIds.findIndex((id) => id === value);
        return selectedIds.toSpliced(itemIdx, 1);
      });
    } else {
      this.value.update((selectedIds) => [...selectedIds, value]);
    }
  }
}

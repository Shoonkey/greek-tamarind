import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Field, form } from '@angular/forms/signals';
import { finalize, Subscription } from 'rxjs';

import {
  ChipListSelect,
  ChipListSelectOption,
} from '../../../../components/chip-list-select/chip-list-select';
import { ApiClient } from '../../../../services/api-client/api-client';
import { HideoutTag } from '../../../../models/HideoutTag';
import { HideoutUploadStep } from '../hideout-upload-step';

export interface HideoutTagsData {
  tagIds: string[];
}

interface ApiData {
  tags: HideoutTag[];
}

@Component({
  selector: 'app-tag-selection-step',
  imports: [ChipListSelect, MatProgressSpinner, Field],
  templateUrl: './tag-selection.html',
  styleUrl: './tag-selection.scss',
})
export class TagSelectionStep implements OnInit, OnDestroy, HideoutUploadStep<HideoutTagsData> {
  private _apiClient = inject(ApiClient);

  formData = form(signal<HideoutTagsData>({ tagIds: [] }));

  apiData = signal<ApiData>({ tags: [] });
  loading = signal<boolean>(false);
  apiErrors = signal<string[]>([]);
  apiSubscription?: Subscription;

  ngOnInit(): void {
    this.loading.set(true);
    this.apiSubscription = this._apiClient
      .getHideoutTags()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (tags) => {
          this.apiData.set({ tags });
        },
        error: (err) => this.apiErrors.update((_err) => [..._err, err]),
      });
  }

  ngOnDestroy(): void {
    if (this.apiSubscription) this.apiSubscription.unsubscribe();
  }

  getTagsAsSelectOptions() {
    if (this.loading()) return [];
    return this.apiData().tags.map<ChipListSelectOption>((tag) => ({
      label: tag.name,
      value: tag.id,
    }));
  }
}

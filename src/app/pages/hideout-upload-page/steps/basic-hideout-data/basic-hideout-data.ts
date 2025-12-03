import { Component, computed, inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Field, form, required, validate } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { finalize, Subscription } from 'rxjs';

import { ApiClient } from '../../../../services/api-client/api-client';
import { HideoutMap } from '../../../../models/HideoutMap';
import { PoeVersion } from '../../../../models/PoeVersion';
import { HideoutUploadStep } from '../hideout-upload-step';

interface ApiData {
  maps: HideoutMap[];
}

export interface BasicHideoutData {
  name: string;
  description: string;
  mapId: string;
  hasMTX: boolean | null;
  poeVersion: PoeVersion | null;
}

@Component({
  selector: 'app-basic-hideout-data-step',
  imports: [
    MatFormFieldModule,
    MatAutocompleteModule,
    MatButtonToggleModule,
    MatSlideToggle,
    CdkTextareaAutosize,
    Field,
    FormsModule,
    MatInputModule,
    MatProgressSpinner,
  ],
  templateUrl: './basic-hideout-data.html',
  styleUrl: './basic-hideout-data.scss',
})
export class BasicHideoutDataStep
  implements OnInit, OnDestroy, HideoutUploadStep<BasicHideoutData>
{
  private _apiClient = inject(ApiClient);

  hideoutMapInput = viewChild.required<MatInput>('hideoutMapInput');

  apiData = signal<ApiData>({ maps: [] });
  loading = signal<boolean>(false);
  apiErrors = signal<string[]>([]);
  apiSubscription?: Subscription;

  mapName = signal<string>('');
  filteredMaps = computed<HideoutMap[]>(() => {
    if (this.loading()) return [];

    const maps = this.apiData().maps;

    if (!this.mapName()) return maps;

    return maps.filter((map) => {
      const queryLowercase = this.mapName().toLowerCase();
      const mapLowercase = map.name.toLowerCase();
      return mapLowercase.includes(queryLowercase);
    });
  });

  formData = form(
    signal<BasicHideoutData>({
      name: '',
      description: '',
      hasMTX: null,
      poeVersion: null,
      mapId: '',
    }),
    (schema) => {
      required(schema.name, { message: 'Please enter a name' });
      required(schema.poeVersion, { message: 'Please select the game version' });

      required(schema.mapId, { message: `Please select a map` });
      validate(schema.mapId, ({ value }) => {
        if (!this.isHideoutMapId(value())) {
          return {
            kind: 'invalidMapId',
            message: 'Please select a valid map',
          };
        }

        return null;
      });
    },
  );

  isHideoutMapId(value: string) {
    return this.apiData().maps.findIndex((m) => m.id === value) >= 0;
  }

  // recalls the last map name update.
  // needed to trigger mapId validation when the mapName input is blurred
  triggerMapIdValidation() {
    const updateType = this.isHideoutMapId(this.mapName()) ? 'map-id' : 'map-substring';
    this.updateMapName(this.mapName(), updateType);
  }

  getMapNameFromId(mapId: string) {
    if (!mapId) return '';

    const option = this.apiData().maps.find((map) => map.id === mapId)!;
    return option ? option.name : '';
  }

  updateMapName(value: string, updateType: 'map-id' | 'map-substring') {
    this.mapName.set(updateType === 'map-id' ? this.getMapNameFromId(value) : value);
    this.formData.mapId().value.set(value);
    this.manuallyUpdateInputErrorState(this.hideoutMapInput(), !this.formData.mapId().valid());
  }

  manuallyUpdateInputErrorState(matInput: MatInput, value: boolean) {
    matInput.errorState = value;
  }

  ngOnInit(): void {
    this.loading.set(true);
    this.apiSubscription = this._apiClient
      .getHideoutMaps()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (maps) => {
          this.apiData.set({ maps });
        },
        error: (err) => this.apiErrors.update((_err) => [..._err, err]),
      });
  }

  ngOnDestroy(): void {
    if (this.apiSubscription) this.apiSubscription.unsubscribe();
  }
}

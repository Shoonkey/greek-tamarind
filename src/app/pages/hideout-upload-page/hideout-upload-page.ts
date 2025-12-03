import { Component, inject, signal, viewChild } from '@angular/core';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { submit } from '@angular/forms/signals';

import { ApiClient } from '../../services/api-client/api-client';
import {
  BasicHideoutData,
  BasicHideoutDataStep,
} from './steps/basic-hideout-data/basic-hideout-data';
import { HideoutTagsData, TagSelectionStep } from './steps/tag-selection/tag-selection';
import { DotHideoutFileData, DotHideoutFileStep } from './steps/dot-hideout-file/dot-hideout-file';
import { HideoutImagesData, ImageFilesStep } from './steps/image-files/image-files';
import { HideoutUploadStep } from './steps/hideout-upload-step';

interface HideoutUploadData
  extends BasicHideoutData,
    DotHideoutFileData,
    HideoutImagesData,
    HideoutTagsData {}

@Component({
  selector: 'app-hideout-upload-page',
  imports: [
    MatStepperModule,
    MatFormFieldModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
    MatSlideToggleModule,
    FormsModule,
    MatButton,
    BasicHideoutDataStep,
    TagSelectionStep,
  ],
  templateUrl: './hideout-upload-page.html',
  styleUrl: './hideout-upload-page.scss',
})
export class HideoutUploadPage {
  private _apiClient = inject(ApiClient);

  basicHideoutDataStep = viewChild.required(BasicHideoutDataStep);
  hideoutTagsStep = viewChild.required(TagSelectionStep);
  dotHideoutFileStep = viewChild.required(DotHideoutFileStep);
  hideoutImagesStep = viewChild.required(ImageFilesStep);

  data = signal<Partial<HideoutUploadData>>({});
  complete = signal<boolean>(false);

  validateCurrentStepAndMoveOn(stepper: MatStepper) {
    const steps: HideoutUploadStep<Record<string, any>>[] = [
      this.basicHideoutDataStep(),
      this.hideoutTagsStep(),
      this.dotHideoutFileStep(),
      this.hideoutImagesStep(),
    ];

    const currStep = steps[stepper.selectedIndex];
    console.log(currStep.formData);
    submit(currStep.formData, async (form) => {
      if (stepper.selectedIndex < stepper.steps.length - 1) {
        this.data.update((d) => ({ ...d, ...form().value() }));
        stepper.next();
        return;
      }

      // const response = await _apiClient.uploadHideout(this.data());
      // if (response.error) {
      //   return {
      //     kind: "apiError",
      //     message: response.errorCode
      //   }
      // }
    });
  }
}

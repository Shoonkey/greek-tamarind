import { Component, signal } from '@angular/core';
import { form } from '@angular/forms/signals';

import { HideoutUploadStep } from '../hideout-upload-step';

export interface HideoutImagesData {
  images: File[];
}

@Component({
  selector: 'app-image-files-step',
  imports: [],
  templateUrl: './image-files.html',
  styleUrl: './image-files.scss',
})
export class ImageFilesStep implements HideoutUploadStep<HideoutImagesData> {
  formData = form(signal<HideoutImagesData>({ images: [] }));
}

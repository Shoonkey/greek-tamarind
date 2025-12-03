import { Component, signal } from '@angular/core';
import { form } from '@angular/forms/signals';

import { HideoutUploadStep } from '../hideout-upload-step';

export interface DotHideoutFileData {
  file: File | null;
}

@Component({
  selector: 'app-dot-hideout-file-step',
  imports: [],
  templateUrl: './dot-hideout-file.html',
  styleUrl: './dot-hideout-file.scss',
})
export class DotHideoutFileStep implements HideoutUploadStep<DotHideoutFileData> {
  formData = form(signal<DotHideoutFileData>({ file: null }));
}

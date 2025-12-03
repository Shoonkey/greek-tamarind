import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageFilesStep } from './image-files';

describe('ImageFilesStep', () => {
  let component: ImageFilesStep;
  let fixture: ComponentFixture<ImageFilesStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageFilesStep],
    }).compileComponents();

    fixture = TestBed.createComponent(ImageFilesStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

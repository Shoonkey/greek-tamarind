import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HideoutUploadPage } from './hideout-upload-page';

describe('HideoutUploadPage', () => {
  let component: HideoutUploadPage;
  let fixture: ComponentFixture<HideoutUploadPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HideoutUploadPage],
    }).compileComponents();

    fixture = TestBed.createComponent(HideoutUploadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

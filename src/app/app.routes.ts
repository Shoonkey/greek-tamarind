import { Routes } from '@angular/router';

import { HideoutList } from './pages/hideout-list/hideout-list';
import { HideoutUploadPage } from './pages/hideout-upload-page/hideout-upload-page';

const appTitle = `PoEtential Hideout`;
const createTitle = (str: string) => `${str} | ${appTitle}`;

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HideoutList,
    title: createTitle('Search for hideouts'),
  },
  {
    path: 'hideout/upload',
    component: HideoutUploadPage,
    title: createTitle('Upload a hideout'),
  },
  // {
  //   path: "/u/:username",
  //   component: ProfilePage
  // }
];

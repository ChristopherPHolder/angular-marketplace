import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { PRESS_PICTURES, PRESS_RELEASE, PRESS_ROOM } from './page-starts';

const loadComponent = async () =>
  (await import('@marketplace/company-site/parts/feature-page')).CompanyPage;

/** What the company tells people who write about it. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/press')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Press',
        data: {
          description: 'News from {company}, pictures and who to call.',
        },
        resolve: {
          page: pageLayout('company-site/press/press-room', PRESS_ROOM),
        },
        loadComponent,
      },
      {
        path: 'press-release/:id',
        title: 'Press release',
        data: { about: 'articleId' },
        resolve: {
          page: pageLayout('company-site/press/press-release', PRESS_RELEASE),
        },
        loadComponent,
      },
      {
        path: 'press-pictures',
        title: 'Press pictures',
        data: { description: 'Pictures of {company}, free for reports.' },
        resolve: {
          page: pageLayout('company-site/press/press-pictures', PRESS_PICTURES),
        },
        loadComponent,
      },
    ],
  },
];

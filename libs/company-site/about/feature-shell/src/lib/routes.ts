import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { ABOUT_US, LEADERSHIP, OUR_HISTORY } from './page-starts';

const loadComponent = async () =>
  (await import('@marketplace/company-site/parts/feature-page')).CompanyPage;

/** Who the company is, where it comes from and who leads it. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/about')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Who we are',
        data: {
          description:
            'What {company} believes in, and where every part of a price goes.',
        },
        resolve: { page: pageLayout('company-site/about/about-us', ABOUT_US) },
        loadComponent,
      },
      {
        path: 'our-history',
        title: 'Our history',
        data: { description: 'How {company} became what it is.' },
        resolve: {
          page: pageLayout('company-site/about/our-history', OUR_HISTORY),
        },
        loadComponent,
      },
      {
        path: 'leadership',
        title: 'Leadership',
        data: { description: 'Who leads {company}, and who decides what.' },
        resolve: {
          page: pageLayout('company-site/about/leadership', LEADERSHIP),
        },
        loadComponent,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { APPLY, JOB, LIFE_AT_THE_COMPANY, OPEN_JOBS } from './page-starts';

const loadComponent = async () =>
  (await import('@marketplace/company-site/parts/feature-page')).CompanyPage;

/** Everything about working for the company. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/careers')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Open jobs',
        data: {
          description:
            'What {company} looks for, what it pays, and how to apply.',
        },
        resolve: {
          page: pageLayout('company-site/careers/open-jobs', OPEN_JOBS),
        },
        loadComponent,
      },
      {
        path: 'job/:id',
        title: 'Job',
        data: { about: 'jobId' },
        resolve: { page: pageLayout('company-site/careers/job', JOB) },
        loadComponent,
      },
      {
        path: 'apply/:id',
        canMatch: [moduleGuard('company-site/applications')],
        title: 'Apply',
        data: { about: 'jobId' },
        resolve: { page: pageLayout('company-site/careers/apply', APPLY) },
        loadComponent,
      },
      {
        path: 'life-at-the-company',
        title: 'Life at the company',
        data: {
          description:
            'What people at {company} do all day, and what they get.',
        },
        resolve: {
          page: pageLayout(
            'company-site/careers/life-at-the-company',
            LIFE_AT_THE_COMPANY,
          ),
        },
        loadComponent,
      },
    ],
  },
];

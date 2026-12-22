import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { COMPANY_HOME } from './company-home';

/** The start page of the company behind the market. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/home')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'The company',
        data: {
          description:
            'What {company} does, how large it is and where to find out more.',
        },
        resolve: {
          page: pageLayout('company-site/home/company-home', COMPANY_HOME),
        },
        loadComponent: async () =>
          (await import('@marketplace/company-site/parts/feature-page'))
            .CompanyPage,
      },
    ],
  },
];

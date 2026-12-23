import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { BOOK_A_DEMO, CONTACT, TALK_TO_SALES } from './page-starts';

const loadComponent = async () =>
  (await import('@marketplace/company-site/parts/feature-page')).CompanyPage;

/** The ways to somebody who can help. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/contact')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Contact',
        data: { description: 'The quickest way to somebody at {company}.' },
        resolve: { page: pageLayout('company-site/contact/contact', CONTACT) },
        loadComponent,
      },
      {
        path: 'talk-to-sales',
        title: 'Talk to sales',
        data: { description: 'For companies that want to sell on {company}.' },
        resolve: {
          page: pageLayout('company-site/contact/talk-to-sales', TALK_TO_SALES),
        },
        loadComponent,
      },
      {
        path: 'book-a-demo',
        title: 'Book a demo',
        data: { description: 'Half an hour that shows you {company}.' },
        resolve: {
          page: pageLayout('company-site/contact/book-a-demo', BOOK_A_DEMO),
        },
        loadComponent,
      },
    ],
  },
];

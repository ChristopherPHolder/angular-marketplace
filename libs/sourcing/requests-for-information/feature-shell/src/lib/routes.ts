import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking the market what it can do, before asking what it costs.
 * Only for people with `sourcing.requests-for-information.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/requests-for-information'),
      permissionGuard('sourcing.requests-for-information.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Information requests',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-information/information-requests',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-information/feature-information-requests'
            )
          ).InformationRequestsPage,
      },
      {
        path: 'information-request/:id',
        title: 'Information request',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-information/information-request',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-information/feature-information-request'
            )
          ).InformationRequestPage,
      },
      {
        path: 'write-an-information-request',
        title: 'Write an information request',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-information/write-an-information-request',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-information/feature-write-an-information-request'
            )
          ).WriteAnInformationRequestPage,
      },
      {
        path: 'response-rate',
        title: 'Response rate',
        resolve: {
          page: pageLayout('sourcing/requests-for-information/response-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-information/feature-response-rate'
            )
          ).ResponseRatePage,
      },
      {
        path: 'score-the-answers',
        title: 'Score the answers',
        resolve: {
          page: pageLayout(
            'sourcing/requests-for-information/score-the-answers',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/requests-for-information/feature-score-the-answers'
            )
          ).ScoreTheAnswersPage,
      },
    ],
  },
];

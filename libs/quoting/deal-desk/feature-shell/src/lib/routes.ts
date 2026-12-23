import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Unusual deals that need a second look.
 * Only for people with `quoting.deal-desk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/deal-desk'),
      permissionGuard('quoting.deal-desk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Deal requests',
        resolve: { page: pageLayout('quoting/deal-desk/deal-requests') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/deal-desk/feature-deal-requests'))
            .DealRequestsPage,
      },
      {
        path: 'deal-request/:id',
        title: 'Deal request',
        resolve: { page: pageLayout('quoting/deal-desk/deal-request') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/deal-desk/feature-deal-request'))
            .DealRequestPage,
      },
      {
        path: 'submit-a-deal',
        title: 'Submit a deal',
        resolve: { page: pageLayout('quoting/deal-desk/submit-a-deal') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/deal-desk/feature-submit-a-deal'))
            .SubmitADealPage,
      },
      {
        path: 'deal-desk-load',
        title: 'Deal desk load',
        resolve: { page: pageLayout('quoting/deal-desk/deal-desk-load') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/deal-desk/feature-deal-desk-load'
            )
          ).DealDeskLoadPage,
      },
      {
        path: 'decide-on-a-deal',
        title: 'Decide on a deal',
        resolve: { page: pageLayout('quoting/deal-desk/decide-on-a-deal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/deal-desk/feature-decide-on-a-deal'
            )
          ).DecideOnADealPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bids left in advance.
 * Only for people with `saleroom.absentee-bids.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/absentee-bids'),
      permissionGuard('saleroom.absentee-bids.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Absentee bids',
        resolve: { page: pageLayout('saleroom/absentee-bids/absentee-bids') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/absentee-bids/feature-absentee-bids'
            )
          ).AbsenteeBidsPage,
      },
      {
        path: 'leave-a-bid',
        title: 'Leave a bid',
        resolve: { page: pageLayout('saleroom/absentee-bids/leave-a-bid') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/absentee-bids/feature-leave-a-bid'
            )
          ).LeaveABidPage,
      },
    ],
  },
];

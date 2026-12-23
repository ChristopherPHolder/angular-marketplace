import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Businesses we want to sell here.
 * Only for people with `seller-relations.recruitment.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/recruitment'),
      permissionGuard('seller-relations.recruitment.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller prospects',
        resolve: {
          page: pageLayout('seller-relations/recruitment/seller-prospects'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/recruitment/feature-seller-prospects'
            )
          ).SellerProspectsPage,
      },
      {
        path: 'seller-prospect/:id',
        title: 'Seller prospect',
        resolve: {
          page: pageLayout('seller-relations/recruitment/seller-prospect'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/recruitment/feature-seller-prospect'
            )
          ).SellerProspectPage,
      },
      {
        path: 'record-a-prospect',
        title: 'Record a prospect',
        resolve: {
          page: pageLayout('seller-relations/recruitment/record-a-prospect'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/recruitment/feature-record-a-prospect'
            )
          ).RecordAProspectPage,
      },
      {
        path: 'recruitment-funnel',
        title: 'Recruitment funnel',
        resolve: {
          page: pageLayout('seller-relations/recruitment/recruitment-funnel'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/recruitment/feature-recruitment-funnel'
            )
          ).RecruitmentFunnelPage,
      },
      {
        path: 'send-an-invitation-batch',
        title: 'Send an invitation batch',
        resolve: {
          page: pageLayout(
            'seller-relations/recruitment/send-an-invitation-batch',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/recruitment/feature-send-an-invitation-batch'
            )
          ).SendAnInvitationBatchPage,
      },
    ],
  },
];

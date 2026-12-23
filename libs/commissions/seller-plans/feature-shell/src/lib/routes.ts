import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Monthly plans that sellers choose from.
 * Only for people with `commissions.seller-plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/seller-plans'),
      permissionGuard('commissions.seller-plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller plans',
        resolve: { page: pageLayout('commissions/seller-plans/seller-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-plans/feature-seller-plans'
            )
          ).SellerPlansPage,
      },
      {
        path: 'seller-plan/:id',
        title: 'Seller plan',
        resolve: { page: pageLayout('commissions/seller-plans/seller-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-plans/feature-seller-plan'
            )
          ).SellerPlanPage,
      },
      {
        path: 'design-a-seller-plan',
        title: 'Design a seller plan',
        resolve: {
          page: pageLayout('commissions/seller-plans/design-a-seller-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-plans/feature-design-a-seller-plan'
            )
          ).DesignASellerPlanPage,
      },
      {
        path: 'plan-adoption',
        title: 'Plan adoption',
        resolve: { page: pageLayout('commissions/seller-plans/plan-adoption') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-plans/feature-plan-adoption'
            )
          ).PlanAdoptionPage,
      },
      {
        path: 'move-sellers-to-a-plan',
        title: 'Move sellers to a plan',
        resolve: {
          page: pageLayout('commissions/seller-plans/move-sellers-to-a-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-plans/feature-move-sellers-to-a-plan'
            )
          ).MoveSellersToAPlanPage,
      },
    ],
  },
];

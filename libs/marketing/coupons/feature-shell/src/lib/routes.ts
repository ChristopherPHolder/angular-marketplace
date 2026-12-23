import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Codes that take something off the price.
 * Only for people with `marketing.coupons.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/coupons'),
      permissionGuard('marketing.coupons.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Coupon codes',
        resolve: { page: pageLayout('marketing/coupons/coupon-codes') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/coupons/feature-coupon-codes'))
            .CouponCodesPage,
      },
      {
        path: 'coupon/:id',
        title: 'Coupon',
        resolve: { page: pageLayout('marketing/coupons/coupon') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/coupons/feature-coupon'))
            .CouponPage,
      },
      {
        path: 'create-coupons',
        title: 'Create coupons',
        resolve: { page: pageLayout('marketing/coupons/create-coupons') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/coupons/feature-create-coupons'
            )
          ).CreateCouponsPage,
      },
    ],
  },
];

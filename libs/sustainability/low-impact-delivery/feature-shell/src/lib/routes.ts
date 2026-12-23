import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Delivery choices that are easier on the air.
 * Only for people with `sustainability.low-impact-delivery.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/low-impact-delivery'),
      permissionGuard('sustainability.low-impact-delivery.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Green delivery options',
        resolve: {
          page: pageLayout(
            'sustainability/low-impact-delivery/green-delivery-options',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/low-impact-delivery/feature-green-delivery-options'
            )
          ).GreenDeliveryOptionsPage,
      },
      {
        path: 'green-delivery-option/:id',
        title: 'Green delivery option',
        resolve: {
          page: pageLayout(
            'sustainability/low-impact-delivery/green-delivery-option',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/low-impact-delivery/feature-green-delivery-option'
            )
          ).GreenDeliveryOptionPage,
      },
      {
        path: 'add-a-green-option',
        title: 'Add a green option',
        resolve: {
          page: pageLayout(
            'sustainability/low-impact-delivery/add-a-green-option',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/low-impact-delivery/feature-add-a-green-option'
            )
          ).AddAGreenOptionPage,
      },
      {
        path: 'green-option-uptake',
        title: 'Green option uptake',
        resolve: {
          page: pageLayout(
            'sustainability/low-impact-delivery/green-option-uptake',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/low-impact-delivery/feature-green-option-uptake'
            )
          ).GreenOptionUptakePage,
      },
      {
        path: 'reward-slower-delivery',
        title: 'Reward slower delivery',
        resolve: {
          page: pageLayout(
            'sustainability/low-impact-delivery/reward-slower-delivery',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/low-impact-delivery/feature-reward-slower-delivery'
            )
          ).RewardSlowerDeliveryPage,
      },
    ],
  },
];

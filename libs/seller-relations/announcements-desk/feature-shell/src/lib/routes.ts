import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * News we send to sellers.
 * Only for people with `seller-relations.announcements-desk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/announcements-desk'),
      permissionGuard('seller-relations.announcements-desk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller bulletins',
        resolve: {
          page: pageLayout(
            'seller-relations/announcements-desk/seller-bulletins',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/announcements-desk/feature-seller-bulletins'
            )
          ).SellerBulletinsPage,
      },
      {
        path: 'seller-bulletin/:id',
        title: 'Seller bulletin',
        resolve: {
          page: pageLayout(
            'seller-relations/announcements-desk/seller-bulletin',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/announcements-desk/feature-seller-bulletin'
            )
          ).SellerBulletinPage,
      },
      {
        path: 'write-a-seller-bulletin',
        title: 'Write a seller bulletin',
        resolve: {
          page: pageLayout(
            'seller-relations/announcements-desk/write-a-seller-bulletin',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/announcements-desk/feature-write-a-seller-bulletin'
            )
          ).WriteASellerBulletinPage,
      },
      {
        path: 'bulletin-reach',
        title: 'Bulletin reach',
        resolve: {
          page: pageLayout(
            'seller-relations/announcements-desk/bulletin-reach',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/announcements-desk/feature-bulletin-reach'
            )
          ).BulletinReachPage,
      },
      {
        path: 'target-sellers',
        title: 'Target sellers',
        resolve: {
          page: pageLayout(
            'seller-relations/announcements-desk/target-sellers',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/announcements-desk/feature-target-sellers'
            )
          ).TargetSellersPage,
      },
    ],
  },
];

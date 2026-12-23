import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Places on the storefront that somebody books for a while.
 * Only for people with `merchandising.slots.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/slots'),
      permissionGuard('merchandising.slots.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Promotional slots',
        resolve: { page: pageLayout('merchandising/slots/promotional-slots') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/slots/feature-promotional-slots'
            )
          ).PromotionalSlotsPage,
      },
      {
        path: 'promotional-slot/:id',
        title: 'Promotional slot',
        resolve: { page: pageLayout('merchandising/slots/promotional-slot') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/slots/feature-promotional-slot'
            )
          ).PromotionalSlotPage,
      },
      {
        path: 'book-a-slot',
        title: 'Book a slot',
        resolve: { page: pageLayout('merchandising/slots/book-a-slot') },
        loadComponent: async () =>
          (await import('@marketplace/merchandising/slots/feature-book-a-slot'))
            .BookASlotPage,
      },
      {
        path: 'slot-yield',
        title: 'Slot yield',
        resolve: { page: pageLayout('merchandising/slots/slot-yield') },
        loadComponent: async () =>
          (await import('@marketplace/merchandising/slots/feature-slot-yield'))
            .SlotYieldPage,
      },
      {
        path: 'price-a-slot',
        title: 'Price a slot',
        resolve: { page: pageLayout('merchandising/slots/price-a-slot') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/slots/feature-price-a-slot'
            )
          ).PriceASlotPage,
      },
    ],
  },
];

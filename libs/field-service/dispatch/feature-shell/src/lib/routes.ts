import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Who goes where, in which order.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/dispatch'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dispatch board',
        resolve: { page: pageLayout('field-service/dispatch/dispatch-board') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/dispatch/feature-dispatch-board'
            )
          ).DispatchBoardPage,
      },
      {
        path: 'dispatch-slot/:id',
        title: 'Dispatch slot',
        resolve: { page: pageLayout('field-service/dispatch/dispatch-slot') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/dispatch/feature-dispatch-slot'
            )
          ).DispatchSlotPage,
      },
      {
        path: 'assign-a-visit',
        title: 'Assign a visit',
        resolve: { page: pageLayout('field-service/dispatch/assign-a-visit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/dispatch/feature-assign-a-visit'
            )
          ).AssignAVisitPage,
      },
      {
        path: 'dispatch-load',
        title: 'Dispatch load',
        resolve: { page: pageLayout('field-service/dispatch/dispatch-load') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/dispatch/feature-dispatch-load'
            )
          ).DispatchLoadPage,
      },
      {
        path: 'swap-technicians',
        title: 'Swap technicians',
        resolve: {
          page: pageLayout('field-service/dispatch/swap-technicians'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/dispatch/feature-swap-technicians'
            )
          ).SwapTechniciansPage,
      },
    ],
  },
];

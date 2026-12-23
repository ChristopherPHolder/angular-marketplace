import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Papers for the board.
 * Only for people with `reporting.statements-pack.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/statements-pack'),
      permissionGuard('reporting.statements-pack.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Board packs',
        resolve: { page: pageLayout('reporting/statements-pack/board-packs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/statements-pack/feature-board-packs'
            )
          ).BoardPacksPage,
      },
      {
        path: 'board-pack/:id',
        title: 'Board pack',
        resolve: { page: pageLayout('reporting/statements-pack/board-pack') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/statements-pack/feature-board-pack'
            )
          ).BoardPackPage,
      },
      {
        path: 'assemble-a-board-pack',
        title: 'Assemble a board pack',
        resolve: {
          page: pageLayout('reporting/statements-pack/assemble-a-board-pack'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/statements-pack/feature-assemble-a-board-pack'
            )
          ).AssembleABoardPackPage,
      },
      {
        path: 'pack-readiness',
        title: 'Pack readiness',
        resolve: {
          page: pageLayout('reporting/statements-pack/pack-readiness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/statements-pack/feature-pack-readiness'
            )
          ).PackReadinessPage,
      },
      {
        path: 'add-commentary',
        title: 'Add commentary',
        resolve: {
          page: pageLayout('reporting/statements-pack/add-commentary'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/statements-pack/feature-add-commentary'
            )
          ).AddCommentaryPage,
      },
    ],
  },
];

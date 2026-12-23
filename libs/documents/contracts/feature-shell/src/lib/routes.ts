import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Agreements with others.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/contracts'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Contracts',
        resolve: { page: pageLayout('documents/contracts/contracts') },
        loadComponent: async () =>
          (await import('@marketplace/documents/contracts/feature-contracts'))
            .ContractsPage,
      },
      {
        path: 'contract/:id',
        title: 'Contract',
        resolve: { page: pageLayout('documents/contracts/contract') },
        loadComponent: async () =>
          (await import('@marketplace/documents/contracts/feature-contract'))
            .ContractPage,
      },
      {
        path: 'contract-editor',
        title: 'Contract editor',
        resolve: { page: pageLayout('documents/contracts/contract-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/contracts/feature-contract-editor'
            )
          ).ContractEditorPage,
      },
    ],
  },
];

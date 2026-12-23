import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Letters to customers.
 * Only for people with `customers.letters.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/letters'),
      permissionGuard('customers.letters.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Letters',
        resolve: { page: pageLayout('customers/letters/letters') },
        loadComponent: async () =>
          (await import('@marketplace/customers/letters/feature-letters'))
            .LettersPage,
      },
      {
        path: 'letter/:id',
        title: 'Letter',
        resolve: { page: pageLayout('customers/letters/letter') },
        loadComponent: async () =>
          (await import('@marketplace/customers/letters/feature-letter'))
            .LetterPage,
      },
      {
        path: 'write-a-letter',
        title: 'Write a letter',
        resolve: { page: pageLayout('customers/letters/write-a-letter') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/letters/feature-write-a-letter'
            )
          ).WriteALetterPage,
      },
    ],
  },
];

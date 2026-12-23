import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Quick answers by a machine.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/assistant')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assistant',
        resolve: { page: pageLayout('communication/assistant/assistant') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/assistant/feature-assistant'
            )
          ).AssistantPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Assistants that answer and sort for you.
 * Only for people with `automation.robots.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/robots'),
      permissionGuard('automation.robots.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assistants at work',
        resolve: { page: pageLayout('automation/robots/assistants-at-work') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/robots/feature-assistants-at-work'
            )
          ).AssistantsAtWorkPage,
      },
      {
        path: 'assistant-setup',
        title: 'Assistant setup',
        resolve: { page: pageLayout('automation/robots/assistant-setup') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/robots/feature-assistant-setup'
            )
          ).AssistantSetupPage,
      },
      {
        path: 'try-the-assistant',
        title: 'Try the assistant',
        resolve: { page: pageLayout('automation/robots/try-the-assistant') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/robots/feature-try-the-assistant'
            )
          ).TryTheAssistantPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What runs on its own, and what it saves.
 * Only for people with `automation.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/home'),
      permissionGuard('automation.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Automation home',
        resolve: { page: pageLayout('automation/home/automation-home') },
        loadComponent: async () =>
          (await import('@marketplace/automation/home/feature-automation-home'))
            .AutomationHomePage,
      },
    ],
  },
];

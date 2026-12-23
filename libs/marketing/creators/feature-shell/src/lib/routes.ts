import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People who make pictures and videos about what is sold here.
 * Only for people with `marketing.creators.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/creators'),
      permissionGuard('marketing.creators.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Creators',
        resolve: { page: pageLayout('marketing/creators/creators') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/creators/feature-creators'))
            .CreatorsPage,
      },
      {
        path: 'creator/:id',
        title: 'Creator',
        resolve: { page: pageLayout('marketing/creators/creator') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/creators/feature-creator'))
            .CreatorPage,
      },
      {
        path: 'creator-brief',
        title: 'Creator brief',
        resolve: { page: pageLayout('marketing/creators/creator-brief') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/creators/feature-creator-brief'
            )
          ).CreatorBriefPage,
      },
    ],
  },
];

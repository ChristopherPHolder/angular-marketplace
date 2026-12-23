import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Groups of people.
 * Only for people with `studio.audience-rules.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.audience-rules.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audience rules',
        resolve: { page: pageLayout('studio/audience-rules/audience-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/audience-rules/feature-audience-rules'
            )
          ).AudienceRulesPage,
      },
      {
        path: 'audience-rule/:id',
        title: 'Audience rule',
        resolve: { page: pageLayout('studio/audience-rules/audience-rule') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/audience-rules/feature-audience-rule'
            )
          ).AudienceRulePage,
      },
    ],
  },
];

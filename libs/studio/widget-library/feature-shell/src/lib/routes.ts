import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The parts of a page.
 * Only for people with `studio.widget-library.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.widget-library.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Widgets',
        resolve: { page: pageLayout('studio/widget-library/widgets') },
        loadComponent: async () =>
          (await import('@marketplace/studio/widget-library/feature-widgets'))
            .WidgetsPage,
      },
      {
        path: 'widget-options',
        title: 'Widget options',
        resolve: { page: pageLayout('studio/widget-library/widget-options') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/widget-library/feature-widget-options'
            )
          ).WidgetOptionsPage,
      },
    ],
  },
];

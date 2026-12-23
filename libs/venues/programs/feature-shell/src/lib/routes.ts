import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What happens when, and on which stage.
 * Only for people with `venues.programs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/programs'),
      permissionGuard('venues.programs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Program',
        resolve: { page: pageLayout('venues/programs/program') },
        loadComponent: async () =>
          (await import('@marketplace/venues/programs/feature-program'))
            .ProgramPage,
      },
      {
        path: 'program-editor/:id',
        title: 'Program editor',
        resolve: { page: pageLayout('venues/programs/program-editor') },
        loadComponent: async () =>
          (await import('@marketplace/venues/programs/feature-program-editor'))
            .ProgramEditorPage,
      },
    ],
  },
];

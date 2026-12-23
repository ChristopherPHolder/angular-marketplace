import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Whole looks to start from.
 * Only for people with `studio.presets.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.presets.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Presets',
        resolve: { page: pageLayout('studio/presets/presets') },
        loadComponent: async () =>
          (await import('@marketplace/studio/presets/feature-presets'))
            .PresetsPage,
      },
      {
        path: 'preset-editor',
        title: 'Preset editor',
        resolve: { page: pageLayout('studio/presets/preset-editor') },
        loadComponent: async () =>
          (await import('@marketplace/studio/presets/feature-preset-editor'))
            .PresetEditorPage,
      },
    ],
  },
];

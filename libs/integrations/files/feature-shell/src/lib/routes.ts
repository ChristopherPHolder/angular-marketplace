import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Data exchanged as files.
 * Only for people with `integrations.files.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/files'),
      permissionGuard('integrations.files.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'File exchanges',
        resolve: { page: pageLayout('integrations/files/file-exchanges') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/files/feature-file-exchanges'
            )
          ).FileExchangesPage,
      },
      {
        path: 'file-exchange/:id',
        title: 'File exchange',
        resolve: { page: pageLayout('integrations/files/file-exchange') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/files/feature-file-exchange'
            )
          ).FileExchangePage,
      },
      {
        path: 'schedule-a-file-drop',
        title: 'Schedule a file drop',
        resolve: {
          page: pageLayout('integrations/files/schedule-a-file-drop'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/files/feature-schedule-a-file-drop'
            )
          ).ScheduleAFileDropPage,
      },
      {
        path: 'file-arrivals',
        title: 'File arrivals',
        resolve: { page: pageLayout('integrations/files/file-arrivals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/files/feature-file-arrivals'
            )
          ).FileArrivalsPage,
      },
      {
        path: 'upload-a-sample-file',
        title: 'Upload a sample file',
        resolve: {
          page: pageLayout('integrations/files/upload-a-sample-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/files/feature-upload-a-sample-file'
            )
          ).UploadASampleFilePage,
      },
    ],
  },
];

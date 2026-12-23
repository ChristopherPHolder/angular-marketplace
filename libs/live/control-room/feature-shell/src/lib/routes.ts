import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Running a show while it is on.
 * Only for people with `live.control-room.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('live/control-room'),
      permissionGuard('live.control-room.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Control room',
        resolve: { page: pageLayout('live/control-room/control-room') },
        loadComponent: async () =>
          (await import('@marketplace/live/control-room/feature-control-room'))
            .ControlRoomPage,
      },
      {
        path: 'camera-check',
        title: 'Camera check',
        resolve: { page: pageLayout('live/control-room/camera-check') },
        loadComponent: async () =>
          (await import('@marketplace/live/control-room/feature-camera-check'))
            .CameraCheckPage,
      },
    ],
  },
];

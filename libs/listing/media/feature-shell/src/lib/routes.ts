import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * Pictures, videos and all-round views.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Full-screen gallery',
    resolve: { page: pageLayout('listing/media/full-screen-gallery') },
    loadComponent: async () =>
      (await import('@marketplace/listing/media/feature-full-screen-gallery'))
        .FullScreenGalleryPage,
  },
];

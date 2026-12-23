import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the market says on social networks.
 * Only for people with `content.social-posts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/social-posts'),
      permissionGuard('content.social-posts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Social posts',
        resolve: { page: pageLayout('content/social-posts/social-posts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/social-posts/feature-social-posts'
            )
          ).SocialPostsPage,
      },
      {
        path: 'write-a-social-post',
        title: 'Write a social post',
        resolve: {
          page: pageLayout('content/social-posts/write-a-social-post'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/social-posts/feature-write-a-social-post'
            )
          ).WriteASocialPostPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What people made of what they bought.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('community/stories')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stories',
        resolve: { page: pageLayout('community/stories/stories') },
        loadComponent: async () =>
          (await import('@marketplace/community/stories/feature-stories'))
            .StoriesPage,
      },
      {
        path: 'story/:id',
        title: 'Story',
        resolve: { page: pageLayout('community/stories/story') },
        loadComponent: async () =>
          (await import('@marketplace/community/stories/feature-story'))
            .StoryPage,
      },
      {
        path: 'write-a-story',
        title: 'Write a story',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('community/stories/write-a-story') },
        loadComponent: async () =>
          (await import('@marketplace/community/stories/feature-write-a-story'))
            .WriteAStoryPage,
      },
    ],
  },
];

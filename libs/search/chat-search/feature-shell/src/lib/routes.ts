import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Searching in a conversation.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/chat-search')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Describe what you want',
        resolve: {
          page: pageLayout('search/chat-search/describe-what-you-want'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/chat-search/feature-describe-what-you-want'
            )
          ).DescribeWhatYouWantPage,
      },
    ],
  },
];

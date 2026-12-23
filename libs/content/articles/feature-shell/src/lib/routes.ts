import { Routes } from '@angular/router';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a market writes itself: guides, news and stories.
 * Only for people with `content.articles.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/articles'),
      permissionGuard('content.articles.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Articles',
        resolve: { page: pageLayout('content/articles/articles') },
        loadComponent: async () =>
          (await import('@marketplace/content/articles/feature-articles'))
            .ArticlesPage,
      },
      {
        path: 'article-editor/:id',
        title: 'Article editor',
        resolve: { page: pageLayout('content/articles/article-editor') },
        canDeactivate: [unsavedGuard],
        loadComponent: async () =>
          (await import('@marketplace/content/articles/feature-article-editor'))
            .ArticleEditorPage,
      },
      {
        path: 'compare-versions/:id',
        title: 'Compare versions',
        resolve: { page: pageLayout('content/articles/compare-versions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/articles/feature-compare-versions'
            )
          ).CompareVersionsPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Help texts customers can read themselves.
 * Only for people with `helpdesk.knowledge.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/knowledge'),
      permissionGuard('helpdesk.knowledge.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Knowledge articles',
        resolve: { page: pageLayout('helpdesk/knowledge/knowledge-articles') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/knowledge/feature-knowledge-articles'
            )
          ).KnowledgeArticlesPage,
      },
      {
        path: 'knowledge-article/:id',
        title: 'Knowledge article',
        resolve: { page: pageLayout('helpdesk/knowledge/knowledge-article') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/knowledge/feature-knowledge-article'
            )
          ).KnowledgeArticlePage,
      },
      {
        path: 'draft-an-article',
        title: 'Draft an article',
        resolve: { page: pageLayout('helpdesk/knowledge/draft-an-article') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/knowledge/feature-draft-an-article'
            )
          ).DraftAnArticlePage,
      },
      {
        path: 'deflection',
        title: 'Deflection',
        resolve: { page: pageLayout('helpdesk/knowledge/deflection') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/knowledge/feature-deflection'))
            .DeflectionPage,
      },
      {
        path: 'flag-an-outdated-article',
        title: 'Flag an outdated article',
        resolve: {
          page: pageLayout('helpdesk/knowledge/flag-an-outdated-article'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/knowledge/feature-flag-an-outdated-article'
            )
          ).FlagAnOutdatedArticlePage,
      },
    ],
  },
];

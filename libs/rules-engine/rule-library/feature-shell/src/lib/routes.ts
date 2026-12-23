import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the rule library of a page show.
 * Only for people with `rules-engine.rule-library.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/rule-library'),
      permissionGuard('rules-engine.rule-library.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rule templates',
        resolve: {
          page: pageLayout('rules-engine/rule-library/rule-templates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-library/feature-rule-templates'
            )
          ).RuleTemplatesPage,
      },
      {
        path: 'rule-template/:id',
        title: 'Rule template',
        resolve: {
          page: pageLayout('rules-engine/rule-library/rule-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-library/feature-rule-template'
            )
          ).RuleTemplatePage,
      },
      {
        path: 'publish-a-rule-template',
        title: 'Publish a rule template',
        resolve: {
          page: pageLayout('rules-engine/rule-library/publish-a-rule-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-library/feature-publish-a-rule-template'
            )
          ).PublishARuleTemplatePage,
      },
      {
        path: 'template-adoption',
        title: 'Template adoption',
        resolve: {
          page: pageLayout('rules-engine/rule-library/template-adoption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-library/feature-template-adoption'
            )
          ).TemplateAdoptionPage,
      },
      {
        path: 'use-a-template',
        title: 'Use a template',
        resolve: {
          page: pageLayout('rules-engine/rule-library/use-a-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-library/feature-use-a-template'
            )
          ).UseATemplatePage,
      },
    ],
  },
];

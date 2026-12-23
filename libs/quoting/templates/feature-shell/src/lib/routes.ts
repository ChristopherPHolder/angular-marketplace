import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Reusable shapes for quote documents.
 * Only for people with `quoting.templates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/templates'),
      permissionGuard('quoting.templates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quote templates',
        resolve: { page: pageLayout('quoting/templates/quote-templates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/templates/feature-quote-templates'
            )
          ).QuoteTemplatesPage,
      },
      {
        path: 'quote-template/:id',
        title: 'Quote template',
        resolve: { page: pageLayout('quoting/templates/quote-template') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/templates/feature-quote-template'
            )
          ).QuoteTemplatePage,
      },
      {
        path: 'design-a-quote-template',
        title: 'Design a quote template',
        resolve: {
          page: pageLayout('quoting/templates/design-a-quote-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/templates/feature-design-a-quote-template'
            )
          ).DesignAQuoteTemplatePage,
      },
      {
        path: 'template-usage',
        title: 'Template usage',
        resolve: { page: pageLayout('quoting/templates/template-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/templates/feature-template-usage'
            )
          ).TemplateUsagePage,
      },
      {
        path: 'add-a-legal-block',
        title: 'Add a legal block',
        resolve: { page: pageLayout('quoting/templates/add-a-legal-block') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/templates/feature-add-a-legal-block'
            )
          ).AddALegalBlockPage,
      },
    ],
  },
];

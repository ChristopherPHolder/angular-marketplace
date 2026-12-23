import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * One agreed meaning for every figure.
 * Only for people with `reporting.metric-definitions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/metric-definitions'),
      permissionGuard('reporting.metric-definitions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Defined figures',
        resolve: {
          page: pageLayout('reporting/metric-definitions/defined-figures'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/metric-definitions/feature-defined-figures'
            )
          ).DefinedFiguresPage,
      },
      {
        path: 'defined-figure/:id',
        title: 'Defined figure',
        resolve: {
          page: pageLayout('reporting/metric-definitions/defined-figure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/metric-definitions/feature-defined-figure'
            )
          ).DefinedFigurePage,
      },
      {
        path: 'define-a-figure',
        title: 'Define a figure',
        resolve: {
          page: pageLayout('reporting/metric-definitions/define-a-figure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/metric-definitions/feature-define-a-figure'
            )
          ).DefineAFigurePage,
      },
      {
        path: 'figure-usage',
        title: 'Figure usage',
        resolve: {
          page: pageLayout('reporting/metric-definitions/figure-usage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/metric-definitions/feature-figure-usage'
            )
          ).FigureUsagePage,
      },
      {
        path: 'propose-a-change-to-a-figure',
        title: 'Propose a change to a figure',
        resolve: {
          page: pageLayout(
            'reporting/metric-definitions/propose-a-change-to-a-figure',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/metric-definitions/feature-propose-a-change-to-a-figure'
            )
          ).ProposeAChangeToAFigurePage,
      },
    ],
  },
];

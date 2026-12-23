import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the sizing localization of a page show.
 * Only for people with `cross-border.sizing-localization.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/sizing-localization'),
      permissionGuard('cross-border.sizing-localization.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Size conversions',
        resolve: {
          page: pageLayout('cross-border/sizing-localization/size-conversions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/sizing-localization/feature-size-conversions'
            )
          ).SizeConversionsPage,
      },
      {
        path: 'size-conversion-table/:id',
        title: 'Size conversion table',
        resolve: {
          page: pageLayout(
            'cross-border/sizing-localization/size-conversion-table',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/sizing-localization/feature-size-conversion-table'
            )
          ).SizeConversionTablePage,
      },
      {
        path: 'add-a-conversion',
        title: 'Add a conversion',
        resolve: {
          page: pageLayout('cross-border/sizing-localization/add-a-conversion'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/sizing-localization/feature-add-a-conversion'
            )
          ).AddAConversionPage,
      },
      {
        path: 'fit-complaints-by-country',
        title: 'Fit complaints by country',
        resolve: {
          page: pageLayout(
            'cross-border/sizing-localization/fit-complaints-by-country',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/sizing-localization/feature-fit-complaints-by-country'
            )
          ).FitComplaintsByCountryPage,
      },
      {
        path: 'test-a-conversion',
        title: 'Test a conversion',
        resolve: {
          page: pageLayout(
            'cross-border/sizing-localization/test-a-conversion',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/sizing-localization/feature-test-a-conversion'
            )
          ).TestAConversionPage,
      },
    ],
  },
];

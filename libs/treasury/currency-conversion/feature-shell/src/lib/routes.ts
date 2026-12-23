import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Changing one currency into another.
 * Only for people with `treasury.currency-conversion.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/currency-conversion'),
      permissionGuard('treasury.currency-conversion.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Conversions',
        resolve: {
          page: pageLayout('treasury/currency-conversion/conversions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/currency-conversion/feature-conversions'
            )
          ).ConversionsPage,
      },
      {
        path: 'conversion-record/:id',
        title: 'Conversion record',
        resolve: {
          page: pageLayout('treasury/currency-conversion/conversion-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/currency-conversion/feature-conversion-record'
            )
          ).ConversionRecordPage,
      },
      {
        path: 'convert-currency',
        title: 'Convert currency',
        resolve: {
          page: pageLayout('treasury/currency-conversion/convert-currency'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/currency-conversion/feature-convert-currency'
            )
          ).ConvertCurrencyPage,
      },
      {
        path: 'conversion-cost',
        title: 'Conversion cost',
        resolve: {
          page: pageLayout('treasury/currency-conversion/conversion-cost'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/currency-conversion/feature-conversion-cost'
            )
          ).ConversionCostPage,
      },
      {
        path: 'set-auto-conversion',
        title: 'Set auto conversion',
        resolve: {
          page: pageLayout('treasury/currency-conversion/set-auto-conversion'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/currency-conversion/feature-set-auto-conversion'
            )
          ).SetAutoConversionPage,
      },
    ],
  },
];

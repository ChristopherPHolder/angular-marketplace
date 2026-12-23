import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Products that are put together from options.
 * Only for people with `quoting.configurator.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/configurator'),
      permissionGuard('quoting.configurator.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Configurable offers',
        resolve: {
          page: pageLayout('quoting/configurator/configurable-offers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/configurator/feature-configurable-offers'
            )
          ).ConfigurableOffersPage,
      },
      {
        path: 'configurable-offer/:id',
        title: 'Configurable offer',
        resolve: {
          page: pageLayout('quoting/configurator/configurable-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/configurator/feature-configurable-offer'
            )
          ).ConfigurableOfferPage,
      },
      {
        path: 'model-a-configurable-offer',
        title: 'Model a configurable offer',
        resolve: {
          page: pageLayout('quoting/configurator/model-a-configurable-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/configurator/feature-model-a-configurable-offer'
            )
          ).ModelAConfigurableOfferPage,
      },
      {
        path: 'option-popularity',
        title: 'Option popularity',
        resolve: { page: pageLayout('quoting/configurator/option-popularity') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/configurator/feature-option-popularity'
            )
          ).OptionPopularityPage,
      },
      {
        path: 'add-a-compatibility-rule',
        title: 'Add a compatibility rule',
        resolve: {
          page: pageLayout('quoting/configurator/add-a-compatibility-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/configurator/feature-add-a-compatibility-rule'
            )
          ).AddACompatibilityRulePage,
      },
    ],
  },
];

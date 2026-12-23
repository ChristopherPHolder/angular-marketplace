import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Ready-made connectors to install.
 * Only for people with `integrations.connector-catalog.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/connector-catalog'),
      permissionGuard('integrations.connector-catalog.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Available connectors',
        resolve: {
          page: pageLayout(
            'integrations/connector-catalog/available-connectors',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/connector-catalog/feature-available-connectors'
            )
          ).AvailableConnectorsPage,
      },
      {
        path: 'connector-profile/:id',
        title: 'Connector profile',
        resolve: {
          page: pageLayout('integrations/connector-catalog/connector-profile'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/connector-catalog/feature-connector-profile'
            )
          ).ConnectorProfilePage,
      },
      {
        path: 'request-a-connector',
        title: 'Request a connector',
        resolve: {
          page: pageLayout(
            'integrations/connector-catalog/request-a-connector',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/connector-catalog/feature-request-a-connector'
            )
          ).RequestAConnectorPage,
      },
      {
        path: 'connector-adoption',
        title: 'Connector adoption',
        resolve: {
          page: pageLayout('integrations/connector-catalog/connector-adoption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/connector-catalog/feature-connector-adoption'
            )
          ).ConnectorAdoptionPage,
      },
      {
        path: 'publish-a-connector',
        title: 'Publish a connector',
        resolve: {
          page: pageLayout(
            'integrations/connector-catalog/publish-a-connector',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/connector-catalog/feature-publish-a-connector'
            )
          ).PublishAConnectorPage,
      },
    ],
  },
];

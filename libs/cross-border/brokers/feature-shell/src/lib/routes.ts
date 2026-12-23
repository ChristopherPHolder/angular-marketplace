import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Agents who clear our goods at borders.
 * Only for people with `cross-border.brokers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/brokers'),
      permissionGuard('cross-border.brokers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customs brokers',
        resolve: { page: pageLayout('cross-border/brokers/customs-brokers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/brokers/feature-customs-brokers'
            )
          ).CustomsBrokersPage,
      },
      {
        path: 'customs-broker/:id',
        title: 'Customs broker',
        resolve: { page: pageLayout('cross-border/brokers/customs-broker') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/brokers/feature-customs-broker'
            )
          ).CustomsBrokerPage,
      },
      {
        path: 'appoint-a-broker',
        title: 'Appoint a broker',
        resolve: { page: pageLayout('cross-border/brokers/appoint-a-broker') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/brokers/feature-appoint-a-broker'
            )
          ).AppointABrokerPage,
      },
      {
        path: 'broker-performance',
        title: 'Broker performance',
        resolve: {
          page: pageLayout('cross-border/brokers/broker-performance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/brokers/feature-broker-performance'
            )
          ).BrokerPerformancePage,
      },
      {
        path: 'send-broker-instructions',
        title: 'Send broker instructions',
        resolve: {
          page: pageLayout('cross-border/brokers/send-broker-instructions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/brokers/feature-send-broker-instructions'
            )
          ).SendBrokerInstructionsPage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Business documents exchanged machine to machine.
 * Only for people with `integrations.edi.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/edi'),
      permissionGuard('integrations.edi.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Electronic documents',
        resolve: { page: pageLayout('integrations/edi/electronic-documents') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/edi/feature-electronic-documents'
            )
          ).ElectronicDocumentsPage,
      },
      {
        path: 'electronic-document/:id',
        title: 'Electronic document',
        resolve: { page: pageLayout('integrations/edi/electronic-document') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/edi/feature-electronic-document'
            )
          ).ElectronicDocumentPage,
      },
      {
        path: 'onboard-a-trading-partner',
        title: 'Onboard a trading partner',
        resolve: {
          page: pageLayout('integrations/edi/onboard-a-trading-partner'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/edi/feature-onboard-a-trading-partner'
            )
          ).OnboardATradingPartnerPage,
      },
      {
        path: 'message-traffic',
        title: 'Message traffic',
        resolve: { page: pageLayout('integrations/edi/message-traffic') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/edi/feature-message-traffic'
            )
          ).MessageTrafficPage,
      },
      {
        path: 'map-a-document-type',
        title: 'Map a document type',
        resolve: { page: pageLayout('integrations/edi/map-a-document-type') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/edi/feature-map-a-document-type'
            )
          ).MapADocumentTypePage,
      },
    ],
  },
];

import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Company papers kept with the account.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/account-documents'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company documents',
        resolve: {
          page: pageLayout('organization/account-documents/company-documents'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-documents/feature-company-documents'
            )
          ).CompanyDocumentsPage,
      },
      {
        path: 'company-document/:id',
        title: 'Company document',
        resolve: {
          page: pageLayout('organization/account-documents/company-document'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-documents/feature-company-document'
            )
          ).CompanyDocumentPage,
      },
      {
        path: 'file-a-company-document',
        title: 'File a company document',
        resolve: {
          page: pageLayout(
            'organization/account-documents/file-a-company-document',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-documents/feature-file-a-company-document'
            )
          ).FileACompanyDocumentPage,
      },
      {
        path: 'document-completeness',
        title: 'Document completeness',
        resolve: {
          page: pageLayout(
            'organization/account-documents/document-completeness',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-documents/feature-document-completeness'
            )
          ).DocumentCompletenessPage,
      },
      {
        path: 'request-a-document',
        title: 'Request a document',
        resolve: {
          page: pageLayout('organization/account-documents/request-a-document'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-documents/feature-request-a-document'
            )
          ).RequestADocumentPage,
      },
    ],
  },
];

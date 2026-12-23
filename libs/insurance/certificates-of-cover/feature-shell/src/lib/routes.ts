import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the certificates of cover of a page show.
 * Only for people with `insurance.certificates-of-cover.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/certificates-of-cover'),
      permissionGuard('insurance.certificates-of-cover.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cover certificates',
        resolve: {
          page: pageLayout(
            'insurance/certificates-of-cover/cover-certificates',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/certificates-of-cover/feature-cover-certificates'
            )
          ).CoverCertificatesPage,
      },
      {
        path: 'cover-certificate/:id',
        title: 'Cover certificate',
        resolve: {
          page: pageLayout('insurance/certificates-of-cover/cover-certificate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/certificates-of-cover/feature-cover-certificate'
            )
          ).CoverCertificatePage,
      },
      {
        path: 'issue-a-certificate',
        title: 'Issue a certificate',
        resolve: {
          page: pageLayout(
            'insurance/certificates-of-cover/issue-a-certificate',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/certificates-of-cover/feature-issue-a-certificate'
            )
          ).IssueACertificatePage,
      },
      {
        path: 'certificate-delivery',
        title: 'Certificate delivery',
        resolve: {
          page: pageLayout(
            'insurance/certificates-of-cover/certificate-delivery',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/certificates-of-cover/feature-certificate-delivery'
            )
          ).CertificateDeliveryPage,
      },
      {
        path: 'reissue-certificates',
        title: 'Reissue certificates',
        resolve: {
          page: pageLayout(
            'insurance/certificates-of-cover/reissue-certificates',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/certificates-of-cover/feature-reissue-certificates'
            )
          ).ReissueCertificatesPage,
      },
    ],
  },
];

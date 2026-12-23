import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Proof that some purchases carry no tax.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/tax-exemptions'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exemption certificates',
        resolve: {
          page: pageLayout(
            'organization/tax-exemptions/exemption-certificates',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/tax-exemptions/feature-exemption-certificates'
            )
          ).ExemptionCertificatesPage,
      },
      {
        path: 'exemption-certificate/:id',
        title: 'Exemption certificate',
        resolve: {
          page: pageLayout('organization/tax-exemptions/exemption-certificate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/tax-exemptions/feature-exemption-certificate'
            )
          ).ExemptionCertificatePage,
      },
      {
        path: 'upload-a-certificate',
        title: 'Upload a certificate',
        resolve: {
          page: pageLayout('organization/tax-exemptions/upload-a-certificate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/tax-exemptions/feature-upload-a-certificate'
            )
          ).UploadACertificatePage,
      },
      {
        path: 'exemption-coverage',
        title: 'Exemption coverage',
        resolve: {
          page: pageLayout('organization/tax-exemptions/exemption-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/tax-exemptions/feature-exemption-coverage'
            )
          ).ExemptionCoveragePage,
      },
      {
        path: 'renew-a-certificate/:id',
        title: 'Renew a certificate',
        resolve: {
          page: pageLayout('organization/tax-exemptions/renew-a-certificate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/tax-exemptions/feature-renew-a-certificate'
            )
          ).RenewACertificatePage,
      },
    ],
  },
];

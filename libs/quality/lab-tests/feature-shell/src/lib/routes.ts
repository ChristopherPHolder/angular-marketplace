import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Tests done by laboratories.
 * Only for people with `quality.lab-tests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/lab-tests'),
      permissionGuard('quality.lab-tests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Test reports',
        resolve: { page: pageLayout('quality/lab-tests/test-reports') },
        loadComponent: async () =>
          (await import('@marketplace/quality/lab-tests/feature-test-reports'))
            .TestReportsPage,
      },
      {
        path: 'test-report/:id',
        title: 'Test report',
        resolve: { page: pageLayout('quality/lab-tests/test-report') },
        loadComponent: async () =>
          (await import('@marketplace/quality/lab-tests/feature-test-report'))
            .TestReportPage,
      },
      {
        path: 'request-a-lab-test',
        title: 'Request a lab test',
        resolve: { page: pageLayout('quality/lab-tests/request-a-lab-test') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/lab-tests/feature-request-a-lab-test'
            )
          ).RequestALabTestPage,
      },
      {
        path: 'test-pass-rate',
        title: 'Test pass rate',
        resolve: { page: pageLayout('quality/lab-tests/test-pass-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/lab-tests/feature-test-pass-rate'
            )
          ).TestPassRatePage,
      },
      {
        path: 'upload-a-test-result',
        title: 'Upload a test result',
        resolve: { page: pageLayout('quality/lab-tests/upload-a-test-result') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/lab-tests/feature-upload-a-test-result'
            )
          ).UploadATestResultPage,
      },
    ],
  },
];

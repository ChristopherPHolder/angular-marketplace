import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Visiting suppliers to see how they work.
 * Only for people with `quality.audits-supplier.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/audits-supplier'),
      permissionGuard('quality.audits-supplier.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier audits',
        resolve: {
          page: pageLayout('quality/audits-supplier/supplier-audits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/audits-supplier/feature-supplier-audits'
            )
          ).SupplierAuditsPage,
      },
      {
        path: 'supplier-audit/:id',
        title: 'Supplier audit',
        resolve: { page: pageLayout('quality/audits-supplier/supplier-audit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/audits-supplier/feature-supplier-audit'
            )
          ).SupplierAuditPage,
      },
      {
        path: 'plan-a-supplier-audit',
        title: 'Plan a supplier audit',
        resolve: {
          page: pageLayout('quality/audits-supplier/plan-a-supplier-audit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/audits-supplier/feature-plan-a-supplier-audit'
            )
          ).PlanASupplierAuditPage,
      },
      {
        path: 'audit-results',
        title: 'Audit results',
        resolve: { page: pageLayout('quality/audits-supplier/audit-results') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/audits-supplier/feature-audit-results'
            )
          ).AuditResultsPage,
      },
      {
        path: 'record-audit-findings',
        title: 'Record audit findings',
        resolve: {
          page: pageLayout('quality/audits-supplier/record-audit-findings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/audits-supplier/feature-record-audit-findings'
            )
          ).RecordAuditFindingsPage,
      },
    ],
  },
];

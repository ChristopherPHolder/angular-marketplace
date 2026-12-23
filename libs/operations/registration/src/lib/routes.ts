// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'personalisation',
    data: { domainPermission: 'operations.personalisation.view' },
    loadChildren: () =>
      import('@marketplace/operations/personalisation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'moderation',
    data: { domainPermission: 'operations.moderation.view' },
    loadChildren: () =>
      import('@marketplace/operations/moderation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reported',
    data: { domainPermission: 'operations.reported.view' },
    loadChildren: () =>
      import('@marketplace/operations/reported/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'disputes',
    data: { domainPermission: 'operations.disputes.view' },
    loadChildren: () =>
      import('@marketplace/operations/disputes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fraud',
    data: { domainPermission: 'operations.fraud.view' },
    loadChildren: () =>
      import('@marketplace/operations/fraud/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'support-desk',
    data: { domainPermission: 'operations.support-desk.view' },
    loadChildren: () =>
      import('@marketplace/operations/support-desk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'people',
    data: { domainPermission: 'operations.people.view' },
    loadChildren: () =>
      import('@marketplace/operations/people/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'roles',
    data: { domainPermission: 'operations.roles.view' },
    loadChildren: () =>
      import('@marketplace/operations/roles/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'support-access',
    data: { domainPermission: 'operations.support-access.view' },
    loadChildren: () =>
      import('@marketplace/operations/support-access/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-admin',
    data: { domainPermission: 'operations.seller-admin.view' },
    loadChildren: () =>
      import('@marketplace/operations/seller-admin/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'order-admin',
    data: { domainPermission: 'operations.order-admin.view' },
    loadChildren: () =>
      import('@marketplace/operations/order-admin/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payment-admin',
    data: { domainPermission: 'operations.payment-admin.view' },
    loadChildren: () =>
      import('@marketplace/operations/payment-admin/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'verification-queue',
    data: { domainPermission: 'operations.verification-queue.view' },
    loadChildren: () =>
      import('@marketplace/operations/verification-queue/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audit',
    data: { domainPermission: 'operations.audit.view' },
    loadChildren: () =>
      import('@marketplace/operations/audit/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'system',
    data: { domainPermission: 'operations.system.view' },
    loadChildren: () =>
      import('@marketplace/operations/system/feature-shell').then(
        (m) => m.routes,
      ),
  },
];

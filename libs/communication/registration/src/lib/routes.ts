// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'messages',
    canMatch: [moduleGuard('communication/messages')],
    loadChildren: () =>
      import('@marketplace/communication/messages/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'inbox',
    loadChildren: () =>
      import('@marketplace/communication/inbox/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'announcements',
    canMatch: [moduleGuard('communication/announcements')],
    loadChildren: () =>
      import('@marketplace/communication/announcements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'help',
    canMatch: [moduleGuard('communication/help')],
    loadChildren: () =>
      import('@marketplace/communication/help/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cases',
    canMatch: [moduleGuard('communication/cases')],
    loadChildren: () =>
      import('@marketplace/communication/cases/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'assistant',
    canMatch: [moduleGuard('communication/assistant')],
    loadChildren: () =>
      import('@marketplace/communication/assistant/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'abuse-reports',
    canMatch: [moduleGuard('communication/abuse-reports')],
    loadChildren: () =>
      import('@marketplace/communication/abuse-reports/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'feedback',
    canMatch: [moduleGuard('communication/feedback')],
    loadChildren: () =>
      import('@marketplace/communication/feedback/feature-shell').then(
        (m) => m.routes,
      ),
  },
];

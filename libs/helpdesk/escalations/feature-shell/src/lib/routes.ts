import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Tickets that need more than the desk can give.
 * Only for people with `helpdesk.escalations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/escalations'),
      permissionGuard('helpdesk.escalations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Escalations',
        resolve: { page: pageLayout('helpdesk/escalations/escalations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/escalations/feature-escalations'
            )
          ).EscalationsPage,
      },
      {
        path: 'escalation/:id',
        title: 'Escalation',
        resolve: { page: pageLayout('helpdesk/escalations/escalation') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/escalations/feature-escalation'))
            .EscalationPage,
      },
      {
        path: 'escalate-a-ticket',
        title: 'Escalate a ticket',
        resolve: { page: pageLayout('helpdesk/escalations/escalate-a-ticket') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/escalations/feature-escalate-a-ticket'
            )
          ).EscalateATicketPage,
      },
      {
        path: 'escalation-causes',
        title: 'Escalation causes',
        resolve: { page: pageLayout('helpdesk/escalations/escalation-causes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/escalations/feature-escalation-causes'
            )
          ).EscalationCausesPage,
      },
      {
        path: 'assign-an-owner',
        title: 'Assign an owner',
        resolve: { page: pageLayout('helpdesk/escalations/assign-an-owner') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/escalations/feature-assign-an-owner'
            )
          ).AssignAnOwnerPage,
      },
    ],
  },
];

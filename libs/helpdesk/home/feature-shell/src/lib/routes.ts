import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every question customers ask, until it is answered.
 * Only for people with `helpdesk.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/home'),
      permissionGuard('helpdesk.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ticket queue',
        resolve: { page: pageLayout('helpdesk/home/ticket-queue') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/home/feature-ticket-queue'))
            .TicketQueuePage,
      },
      {
        path: 'ticket-file/:id',
        title: 'Ticket file',
        resolve: { page: pageLayout('helpdesk/home/ticket-file') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/home/feature-ticket-file'))
            .TicketFilePage,
      },
      {
        path: 'log-a-ticket',
        title: 'Log a ticket',
        resolve: { page: pageLayout('helpdesk/home/log-a-ticket') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/home/feature-log-a-ticket'))
            .LogATicketPage,
      },
      {
        path: 'desk-today',
        title: 'Desk today',
        resolve: { page: pageLayout('helpdesk/home/desk-today') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/home/feature-desk-today'))
            .DeskTodayPage,
      },
      {
        path: 'change-tickets-in-bulk',
        title: 'Change tickets in bulk',
        resolve: { page: pageLayout('helpdesk/home/change-tickets-in-bulk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/home/feature-change-tickets-in-bulk'
            )
          ).ChangeTicketsInBulkPage,
      },
    ],
  },
];

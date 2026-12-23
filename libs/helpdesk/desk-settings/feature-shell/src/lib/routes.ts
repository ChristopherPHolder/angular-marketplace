import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Forms and rules that shape how tickets arrive.
 * Only for people with `helpdesk.desk-settings.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/desk-settings'),
      permissionGuard('helpdesk.desk-settings.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ticket forms',
        resolve: { page: pageLayout('helpdesk/desk-settings/ticket-forms') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/desk-settings/feature-ticket-forms'
            )
          ).TicketFormsPage,
      },
      {
        path: 'ticket-form/:id',
        title: 'Ticket form',
        resolve: { page: pageLayout('helpdesk/desk-settings/ticket-form') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/desk-settings/feature-ticket-form'
            )
          ).TicketFormPage,
      },
      {
        path: 'build-a-ticket-form',
        title: 'Build a ticket form',
        resolve: {
          page: pageLayout('helpdesk/desk-settings/build-a-ticket-form'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/desk-settings/feature-build-a-ticket-form'
            )
          ).BuildATicketFormPage,
      },
      {
        path: 'field-completion',
        title: 'Field completion',
        resolve: {
          page: pageLayout('helpdesk/desk-settings/field-completion'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/desk-settings/feature-field-completion'
            )
          ).FieldCompletionPage,
      },
      {
        path: 'add-a-ticket-rule',
        title: 'Add a ticket rule',
        resolve: {
          page: pageLayout('helpdesk/desk-settings/add-a-ticket-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/desk-settings/feature-add-a-ticket-rule'
            )
          ).AddATicketRulePage,
      },
    ],
  },
];

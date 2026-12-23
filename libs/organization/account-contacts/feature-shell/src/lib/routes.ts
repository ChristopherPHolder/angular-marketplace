import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The people on both sides of the relationship.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/account-contacts'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Account contacts',
        resolve: {
          page: pageLayout('organization/account-contacts/account-contacts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-contacts/feature-account-contacts'
            )
          ).AccountContactsPage,
      },
      {
        path: 'account-contact/:id',
        title: 'Account contact',
        resolve: {
          page: pageLayout('organization/account-contacts/account-contact'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-contacts/feature-account-contact'
            )
          ).AccountContactPage,
      },
      {
        path: 'add-a-contact',
        title: 'Add a contact',
        resolve: {
          page: pageLayout('organization/account-contacts/add-a-contact'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-contacts/feature-add-a-contact'
            )
          ).AddAContactPage,
      },
      {
        path: 'relationship-overview',
        title: 'Relationship overview',
        resolve: {
          page: pageLayout(
            'organization/account-contacts/relationship-overview',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-contacts/feature-relationship-overview'
            )
          ).RelationshipOverviewPage,
      },
      {
        path: 'message-an-account-team',
        title: 'Message an account team',
        resolve: {
          page: pageLayout(
            'organization/account-contacts/message-an-account-team',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/account-contacts/feature-message-an-account-team'
            )
          ).MessageAnAccountTeamPage,
      },
    ],
  },
];

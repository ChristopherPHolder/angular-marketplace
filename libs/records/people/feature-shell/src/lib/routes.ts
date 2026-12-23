import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * People and firms: the records of the market.
 * Only for people with `records.people.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'people',
  entries: [
    {
      kind: 'user',
      path: 'users',
      page: 'user-record',
      label: 'Person',
      labelMany: 'People',
    },
    {
      kind: 'address',
      path: 'addresses',
      page: 'address-record',
      label: 'Address',
      labelMany: 'Addresses',
    },
    {
      kind: 'seller',
      path: 'sellers',
      page: 'seller-record',
      label: 'Seller',
      labelMany: 'Sellers',
    },
    {
      kind: 'company',
      path: 'companies',
      page: 'company-record',
      label: 'Company',
      labelMany: 'Companies',
    },
    {
      kind: 'client',
      path: 'clients',
      page: 'client-record',
      label: 'Client',
      labelMany: 'Clients',
    },
    {
      kind: 'partner',
      path: 'partners',
      page: 'partner-record',
      label: 'Partner',
      labelMany: 'Partners',
    },
    {
      kind: 'role',
      path: 'roles',
      page: 'role-record',
      label: 'Role',
      labelMany: 'Roles',
    },
  ],
});

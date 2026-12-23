import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People and firms: the records of the market.
 * Only for people with `records.people.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.people.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'users' },
      {
        path: 'users',
        title: 'People',
        resolve: { page: pageLayout('records/people/users') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-users')).UsersPage,
      },
      {
        path: 'users/:id',
        title: 'Person',
        resolve: { page: pageLayout('records/people/user-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-user-record'))
            .UserRecordPage,
      },
      {
        path: 'addresses',
        title: 'Addresses',
        resolve: { page: pageLayout('records/people/addresses') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-addresses'))
            .AddressesPage,
      },
      {
        path: 'addresses/:id',
        title: 'Address',
        resolve: { page: pageLayout('records/people/address-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-address-record'))
            .AddressRecordPage,
      },
      {
        path: 'sellers',
        title: 'Sellers',
        resolve: { page: pageLayout('records/people/sellers') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-sellers'))
            .SellersPage,
      },
      {
        path: 'sellers/:id',
        title: 'Seller',
        resolve: { page: pageLayout('records/people/seller-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-seller-record'))
            .SellerRecordPage,
      },
      {
        path: 'companies',
        title: 'Companies',
        resolve: { page: pageLayout('records/people/companies') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-companies'))
            .CompaniesPage,
      },
      {
        path: 'companies/:id',
        title: 'Company',
        resolve: { page: pageLayout('records/people/company-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-company-record'))
            .CompanyRecordPage,
      },
      {
        path: 'clients',
        title: 'Clients',
        resolve: { page: pageLayout('records/people/clients') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-clients'))
            .ClientsPage,
      },
      {
        path: 'clients/:id',
        title: 'Client',
        resolve: { page: pageLayout('records/people/client-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-client-record'))
            .ClientRecordPage,
      },
      {
        path: 'partners',
        title: 'Partners',
        resolve: { page: pageLayout('records/people/partners') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-partners'))
            .PartnersPage,
      },
      {
        path: 'partners/:id',
        title: 'Partner',
        resolve: { page: pageLayout('records/people/partner-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-partner-record'))
            .PartnerRecordPage,
      },
      {
        path: 'roles',
        title: 'Roles',
        resolve: { page: pageLayout('records/people/roles') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-roles')).RolesPage,
      },
      {
        path: 'roles/:id',
        title: 'Role',
        resolve: { page: pageLayout('records/people/role-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/people/feature-role-record'))
            .RoleRecordPage,
      },
    ],
  },
];

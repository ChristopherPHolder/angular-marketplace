import { pagesOf } from '@marketplace/core/kinds/feature';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Who you buy from. */
export const routes = pagesOf(
  {
    domain: 'purchasing/suppliers',
    access: 'permission',
    store: SuppliersStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'suppliers',
      title: 'Suppliers',
      intro: 'Every supplier, how punctual and how reliable.',
    },
    {
      page: 'detail',
      name: 'supplier',
      title: 'Supplier',
    },
    {
      page: 'create',
      name: 'add-a-supplier',
      title: 'Add a supplier',
      intro: 'Name a contact who answers.',
      submit: 'Add them',
      done: 'Added. Check their papers before the first order.',
    },
  ],
);

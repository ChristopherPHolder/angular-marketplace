import type { EntityRules } from './entity-rules';

const may = (what: 'view' | 'manage', ...domains: readonly string[]) =>
  domains.map((domain) => `${domain}.${what}`);

/** Kept and changed by the people of these parts of the company. */
function companyOnly(
  plural: string,
  manage: readonly string[],
  view: readonly string[] = [],
): EntityRules {
  return {
    plural,
    read: may('view', ...manage, ...view),
    create: may('manage', ...manage),
    staff: may('manage', ...manage),
  };
}

export const COMPANY_STOCK_ENTITY_RULES: Readonly<Record<string, EntityRules>> =
  {
    // Public reports and certificates are for the pages that ask `mayReadDocument`.
    document: {
      ...companyOnly('documents', [
        'documents.library',
        'documents.contracts',
        'compliance.policies',
      ]),
      people: ['ownerId'],
    },
    company: {
      ...companyOnly(
        'companies',
        ['customers.key-accounts'],
        ['business.today', 'venues.exhibitors'],
      ),
    },
    supplier: companyOnly(
      'suppliers',
      ['purchasing.suppliers'],
      ['purchasing.purchase-orders', 'finance.payables'],
    ),
    'supplier-price': companyOnly('supplier-prices', [
      'purchasing.supplier-prices',
    ]),
    'purchase-order': {
      ...companyOnly(
        'purchase-orders',
        ['purchasing.purchase-orders', 'purchasing.approvals'],
        ['warehouse.receiving', 'purchasing.supplier-bills'],
      ),
      systemFields: ['number', 'total', 'createdAt'],
    },
    'storage-place': companyOnly(
      'storage-places',
      ['warehouse.places'],
      ['warehouse.stock'],
    ),
    'stock-item': companyOnly(
      'stock-items',
      ['warehouse.stock', 'warehouse.stocktaking'],
      ['stores.store-stock', 'purchasing.reordering'],
    ),
    'stock-movement': companyOnly('stock-movements', ['warehouse.movements']),
    // Whoever asks sees their own, and others decide about it.
    requisition: {
      plural: 'requisitions',
      read: 'theirs',
      create: 'signed-in',
      staff: may('manage', 'business.approvals'),
      people: ['requesterId'],
      approvals: { waiting: ['approved', 'rejected'] },
      staffStatuses: ['ordered'],
      staffFields: ['approverId', 'answer'],
      systemFields: ['total', 'createdAt'],
    },
    recall: {
      plural: 'recalls',
      read: 'anyone',
      create: may('manage', 'compliance.recalls'),
      staff: may('manage', 'compliance.recalls'),
      publicStatuses: ['open', 'done'],
      privateFields: ['ownerId', 'ownerName', 'sold'],
    },
    budget: {
      ...companyOnly('budgets', ['finance.budgets', 'business.team-budgets']),
      people: ['ownerId'],
      systemFields: ['spent'],
    },
  };

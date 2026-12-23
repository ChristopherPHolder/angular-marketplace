import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import {
  SUPPLIER_STATUSES,
  Supplier,
  supplierTitle,
} from '@marketplace/entities/supplier/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load suppliers, and what is worth knowing about each. */
export const supplierData = recordData<Supplier>({
  loader: SupplierLoader,
  repository: SupplierRepository,
  label: 'Supplier',
  failed: 'We couldn’t load the suppliers',
  titleOf: supplierTitle,
  sort: 'name',
  statuses: SUPPLIER_STATUSES,
  choices: { status: SUPPLIER_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'minimumOrder', label: 'Smallest order', kind: 'money' },
    { name: 'since', label: 'Supplier since', kind: 'date' },
  ],
});

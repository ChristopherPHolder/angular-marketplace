import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import {
  STORE_STATUSES,
  Store,
  storeTitle,
} from '@marketplace/entities/store/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load stores, and what is worth knowing about each. */
export const storeData = recordData<Store>({
  loader: StoreLoader,
  repository: StoreRepository,
  label: 'Store',
  failed: 'We couldn’t load the stores',
  titleOf: storeTitle,
  sort: 'name',
  statuses: STORE_STATUSES,
  choices: { status: STORE_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'openedAt', label: 'Open since', kind: 'date' },
    { name: 'area', label: 'Square meters', kind: 'number' },
  ],
});

import {
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';
import {
  CLIENT_PACKAGE_OPTIONS,
  CLIENT_STATUSES,
  Client,
  clientTitle,
} from '@marketplace/entities/client/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load clients, and what is worth knowing about each. */
export const clientData = recordData<Client>({
  loader: ClientLoader,
  repository: ClientRepository,
  label: 'Client',
  failed: 'We couldn’t load the clients',
  titleOf: clientTitle,
  sort: 'name',
  statuses: CLIENT_STATUSES,
  choices: { status: CLIENT_STATUSES, package: CLIENT_PACKAGE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'monthlyFee', label: 'Monthly fee', kind: 'money' },
    { name: 'package', label: 'Package', kind: 'choice' },
  ],
});

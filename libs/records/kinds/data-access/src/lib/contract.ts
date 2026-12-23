import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import {
  CONTRACT_KIND_OPTIONS,
  CONTRACT_STATUSES,
  Contract,
  contractTitle,
} from '@marketplace/entities/contract/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load contracts, and what is worth knowing about each. */
export const contractData = recordData<Contract>({
  loader: ContractLoader,
  repository: ContractRepository,
  label: 'Contract',
  failed: 'We couldn’t load the contracts',
  titleOf: contractTitle,
  sort: 'endsAt',
  statuses: CONTRACT_STATUSES,
  choices: { status: CONTRACT_STATUSES, kind: CONTRACT_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'value', label: 'Worth', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});

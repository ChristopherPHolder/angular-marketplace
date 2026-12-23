import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import {
  POLICY_AREA_OPTIONS,
  POLICY_STATUSES,
  Policy,
  policyTitle,
} from '@marketplace/entities/policy/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load policies, and what is worth knowing about each. */
export const policyData = recordData<Policy>({
  loader: PolicyLoader,
  repository: PolicyRepository,
  label: 'Policy',
  failed: 'We couldn’t load the policies',
  titleOf: policyTitle,
  sort: 'title',
  statuses: POLICY_STATUSES,
  choices: { status: POLICY_STATUSES, area: POLICY_AREA_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'area', label: 'Area', kind: 'choice' },
    { name: 'effectiveAt', label: 'Applies from', kind: 'date' },
  ],
});

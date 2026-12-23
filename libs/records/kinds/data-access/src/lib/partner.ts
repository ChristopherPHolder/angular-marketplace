import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
  Partner,
  partnerTitle,
} from '@marketplace/entities/partner/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load partners, and what is worth knowing about each. */
export const partnerData = recordData<Partner>({
  loader: PartnerLoader,
  repository: PartnerRepository,
  label: 'Partner',
  failed: 'We couldn’t load the partners',
  titleOf: partnerTitle,
  sort: 'name',
  statuses: PARTNER_STATUSES,
  choices: {
    status: PARTNER_STATUSES,
    kind: PARTNER_KIND_OPTIONS,
    level: PARTNER_LEVEL_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'earned', label: 'Earned', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});

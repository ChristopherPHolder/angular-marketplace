import {
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
  rateCardTitle,
} from '@marketplace/entities/rate-card/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load rate cards, and what is worth knowing about each. */
export const rateCardData = recordData<RateCard>({
  loader: RateCardLoader,
  repository: RateCardRepository,
  label: 'Rate card',
  failed: 'We couldn’t load the rate cards',
  titleOf: rateCardTitle,
  sort: 'name',
  statuses: RATE_CARD_STATUSES,
  choices: { status: RATE_CARD_STATUSES, zone: RATE_CARD_ZONE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'base', label: 'Per parcel', kind: 'money' },
    { name: 'zone', label: 'Zone', kind: 'choice' },
  ],
});

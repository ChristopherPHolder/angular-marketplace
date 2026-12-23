import {
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load promotions, and what is worth knowing about each. */
export const promotionData = recordData<Promotion>({
  loader: PromotionLoader,
  repository: PromotionRepository,
  label: 'Promotion',
  failed: 'We couldn’t load the promotions',
  titleOf: promotionTitle,
  sort: 'endsAt',
  statuses: PROMOTION_STATUSES,
  choices: { status: PROMOTION_STATUSES, kind: PROMOTION_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount off', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});

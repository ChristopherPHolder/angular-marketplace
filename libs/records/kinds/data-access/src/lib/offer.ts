import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import {
  OFFER_STATUSES,
  Offer,
  offerTitle,
} from '@marketplace/entities/offer/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load offers, and what is worth knowing about each. */
export const offerData = recordData<Offer>({
  loader: OfferLoader,
  repository: OfferRepository,
  label: 'Offer',
  failed: 'We couldn’t load the offers',
  titleOf: offerTitle,
  sort: '-madeAt',
  statuses: OFFER_STATUSES,
  choices: { status: OFFER_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Offer', kind: 'money' },
    { name: 'madeAt', label: 'Made', kind: 'date' },
  ],
});

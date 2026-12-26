import {
  type Offer,
  type OfferStatus,
  isOfferTooLate,
} from '@marketplace/entities/offer/model';

const NEWS: Readonly<Record<OfferStatus, string>> = {
  open: 'The seller has two days to answer.',
  countered: 'The seller would take a little more. It is your turn.',
  accepted: 'They said yes. Pay within two days to keep it.',
  paid: 'It is yours.',
  declined: 'They said no. You can try once more with a higher one.',
  withdrawn: 'You took it back.',
  expired: 'Nobody answered in time.',
};

/** What happens now, in English for the `text` pipe. */
export function offerNews(offer: Offer, now = new Date()): string {
  return NEWS[isOfferTooLate(offer, now) ? 'expired' : offer.status];
}

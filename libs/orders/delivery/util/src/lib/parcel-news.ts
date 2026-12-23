import type {
  Shipment,
  ShipmentStatus,
} from '@marketplace/entities/shipment/model';

/** What somebody wants to hear first, and what they can do about it. */
export interface ParcelNews {
  readonly heading: string;
  readonly text: string;
  readonly tone: 'info' | 'success' | 'warning' | 'danger';
  /** Whether something is wrong that a claim can solve. */
  readonly canClaim: boolean;
}

const NEWS: Readonly<Record<ShipmentStatus, ParcelNews>> = {
  preparing: {
    heading: 'The seller packs it',
    text: 'As soon as the carrier has it, you can follow it here.',
    tone: 'info',
    canClaim: false,
  },
  sent: {
    heading: 'It should be here on {day}',
    text: 'It travels to a depot near you now.',
    tone: 'info',
    canClaim: false,
  },
  delayed: {
    heading: 'It comes later than planned',
    text: 'You don’t have to do anything. We watch it for you.',
    tone: 'warning',
    canClaim: false,
  },
  'out-for-delivery': {
    heading: 'It comes today',
    text: 'It is in the van. Drivers come until eight in the evening.',
    tone: 'info',
    canClaim: false,
  },
  delivered: {
    heading: 'It is there',
    text: 'Not with you? Look at the help below.',
    tone: 'success',
    canClaim: true,
  },
  returned: {
    heading: 'It went back to the seller',
    text: 'Nobody could take it. Ask the seller to send it again.',
    tone: 'warning',
    canClaim: true,
  },
  lost: {
    heading: 'The carrier can’t find it',
    text: 'Tell us, and you get your money back or another one.',
    tone: 'danger',
    canClaim: true,
  },
  cancelled: {
    heading: 'It isn’t sent any more',
    text: 'The order was cancelled before the parcel left.',
    tone: 'info',
    canClaim: false,
  },
};

const LATE: ParcelNews = {
  heading: 'It should have been here on {day}',
  text: 'Nobody told us why. If it isn’t here tomorrow, report it.',
  tone: 'warning',
  canClaim: true,
};

export function parcelNews(
  { status, expectedAt }: Pick<Shipment, 'status' | 'expectedAt'>,
  now = new Date(),
): ParcelNews {
  const today = now.toISOString().slice(0, 10);
  const isLate =
    (status === 'sent' || status === 'delayed') &&
    expectedAt !== undefined &&
    expectedAt.slice(0, 10) < today;
  if (isLate) return LATE;
  if (status === 'sent' && !expectedAt) {
    return { ...NEWS.sent, heading: 'It is on its way' };
  }
  return NEWS[status];
}

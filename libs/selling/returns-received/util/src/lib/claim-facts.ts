import type { Claim } from '@marketplace/entities/claim/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Shipment } from '@marketplace/entities/shipment/model';

/** Something we know for sure. For whom it speaks is up to whoever decides. */
export interface ClaimFact {
  /** In English, with `{name}` for each value. */
  readonly text: string;
  readonly values?: Readonly<Record<string, string | number>>;
  readonly speaksFor: 'buyer' | 'seller' | 'nobody';
}

/** Buyers can send something back for this long. */
const RETURN_DAYS = 30;
const DAY = 86_400_000;

const daysBetween = (from: string, to: string) =>
  Math.max(0, Math.floor((Date.parse(to) - Date.parse(from)) / DAY));

/** What orders, parcels and photos say about a claim, so that nobody has to look it up. */
export function claimFacts(
  claim: Claim,
  {
    order,
    shipments = [],
  }: {
    readonly order?: Order;
    readonly shipments?: readonly Shipment[];
  },
): readonly ClaimFact[] {
  const parcel = shipments.find(({ direction }) => direction === 'outbound');
  const arrivedAt =
    parcel?.status === 'delivered'
      ? parcel.events
          .map(({ at }) => at)
          .toSorted()
          .at(-1)
      : undefined;
  const facts: ClaimFact[] = [];

  if (claim.reason === 'not-arrived') {
    if (parcel?.status === 'lost')
      facts.push({
        text: 'The carrier says it is lost',
        speaksFor: 'buyer',
      });
    else if (arrivedAt)
      facts.push({
        text: 'The carrier says it arrived',
        speaksFor: 'seller',
      });
    else
      facts.push({
        text: 'The carrier never said that it arrived',
        speaksFor: 'buyer',
      });
  } else if (arrivedAt) {
    const days = daysBetween(arrivedAt, claim.openedAt);
    const isInTime = days <= RETURN_DAYS;
    facts.push({
      text: isInTime
        ? 'They wrote {days} days after it arrived. They have 30.'
        : 'They wrote {days} days after it arrived, and had 30.',
      values: { days },
      speaksFor: isInTime ? 'buyer' : 'seller',
    });
  }

  if (claim.reason === 'damaged' || claim.reason === 'not-as-described')
    facts.push(
      claim.evidence.length
        ? {
            text: 'There are {count} photos of it',
            values: { count: claim.evidence.length },
            speaksFor: 'buyer',
          }
        : {
            text: 'There is no photo. You can ask for one.',
            speaksFor: 'nobody',
          },
    );
  if (claim.reason === 'changed-mind')
    facts.push({
      text: 'Nobody needs a reason within 30 days. They pay for sending it back.',
      speaksFor: 'buyer',
    });
  if (order && order.deliveryMode === 'pickup')
    facts.push({
      text: 'They picked it up themselves and could look at it',
      speaksFor: 'seller',
    });
  return facts;
}

import type { TextValues } from '@marketplace/core/localization/util';
import type { Claim } from '@marketplace/entities/claim/model';
import type { Shipment } from '@marketplace/entities/shipment/model';
import type { DisputeRules } from './dispute-rules';

/** Something we know, and whom it speaks for. */
export interface Fact {
  readonly id: string;
  readonly speaksFor: 'buyer' | 'seller' | 'nobody';
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly values?: TextValues;
  /** When it happened, if that matters. */
  readonly at?: string;
}

/** What is known about a claim besides what the two sides say. */
export interface Known {
  readonly claim: Claim;
  readonly shipments: readonly Shipment[];
  /** Everything this buyer ever claimed, with this one. */
  readonly claims: readonly Claim[];
  readonly rules: DisputeRules;
  readonly now: number;
}

const DAY = 86_400_000;
const YEAR = 365 * DAY;

/** What usually decides a claim of this kind. */
export function factsOf(known: Known): readonly Fact[] {
  return [
    ...smallAmount(known),
    ...silence(known),
    ...byReason(known),
    ...manyClaims(known),
  ];
}

function byReason(known: Known): readonly Fact[] {
  switch (known.claim.reason) {
    case 'not-arrived':
      return [whereItIs(known)];
    case 'damaged':
    case 'not-as-described':
      return [pictures(known.claim)];
    case 'changed-mind':
      return [howLate(known)];
    default:
      return [];
  }
}

function smallAmount({ claim, rules }: Known): readonly Fact[] {
  return claim.amount.amount <= rules.smallAmount
    ? [
        {
          id: 'small',
          speaksFor: 'buyer',
          label: 'So little that we give it back without asking',
        },
      ]
    : [];
}

function silence({ claim, now }: Known): readonly Fact[] {
  if (Date.parse(claim.answerBy) >= now) return [];
  if (claim.status === 'waiting-for-buyer') {
    return [
      {
        id: 'silence',
        speaksFor: 'seller',
        label: 'The buyer didn’t answer in time',
        at: claim.answerBy,
      },
    ];
  }
  return claim.status === 'open' || claim.status === 'waiting-for-seller'
    ? [
        {
          id: 'silence',
          speaksFor: 'buyer',
          label: 'The seller didn’t answer in time',
          at: claim.answerBy,
        },
      ]
    : [];
}

/** The parcel to the buyer. One that goes back says nothing about this. */
const parcelOf = (shipments: readonly Shipment[]) =>
  shipments.find(({ direction }) => direction === 'outbound');

const arrivalOf = (shipment?: Shipment): string | undefined =>
  shipment?.status === 'delivered'
    ? (shipment.events
        .map(({ at }) => at)
        .toSorted()
        .at(-1) ?? shipment.expectedAt)
    : undefined;

function whereItIs({ shipments, rules, now }: Known): Fact {
  const parcel = parcelOf(shipments);
  if (!parcel?.sentAt) {
    return {
      id: 'parcel',
      speaksFor: 'buyer',
      label: 'It was never sent, as far as we know',
    };
  }
  const { carrier, expectedAt } = parcel;
  const arrivedAt = arrivalOf(parcel);
  if (arrivedAt) {
    return {
      id: 'parcel',
      speaksFor: 'seller',
      label: '{carrier} says that it was delivered',
      values: { carrier },
      at: arrivedAt,
    };
  }
  const late = expectedAt ? now - Date.parse(expectedAt) : 0;
  return late > rules.daysUntilLost * DAY
    ? {
        id: 'parcel',
        speaksFor: 'buyer',
        label: 'It is {days} days late and counts as lost',
        values: { days: Math.floor(late / DAY) },
        at: expectedAt,
      }
    : {
        id: 'parcel',
        speaksFor: 'nobody',
        label: 'It is still on its way',
        at: expectedAt,
      };
}

function pictures({ evidence }: Claim): Fact {
  return evidence.length
    ? {
        id: 'pictures',
        speaksFor: 'buyer',
        label: 'The buyer sent {count} pictures',
        values: { count: evidence.length },
      }
    : {
        id: 'pictures',
        speaksFor: 'seller',
        label: 'The buyer sent no pictures',
      };
}

function howLate({ claim, shipments, rules }: Known): Fact {
  const arrivedAt = arrivalOf(parcelOf(shipments));
  if (!arrivedAt) {
    return {
      id: 'return',
      speaksFor: 'buyer',
      label: 'They changed their mind before it arrived',
    };
  }
  const days = Math.floor(
    (Date.parse(claim.openedAt) - Date.parse(arrivedAt)) / DAY,
  );
  return {
    id: 'return',
    speaksFor: days <= rules.daysToReturn ? 'buyer' : 'seller',
    label: 'They changed their mind {days} days after it arrived',
    values: { days: Math.max(0, days) },
    at: arrivedAt,
  };
}

function manyClaims({ claims, rules, now }: Known): readonly Fact[] {
  const count = claims.filter(
    ({ openedAt }) => now - Date.parse(openedAt) < YEAR,
  ).length;
  return count >= rules.manyClaims
    ? [
        {
          id: 'many',
          speaksFor: 'seller',
          label: 'The buyer opened {count} claims within a year',
          values: { count },
        },
      ]
    : [];
}

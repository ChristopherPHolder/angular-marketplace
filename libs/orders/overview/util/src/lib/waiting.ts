import { Picture } from '@marketplace/core/media/util';
import type { Bid } from '@marketplace/entities/bid/model';
import { Claim, whoseTurn } from '@marketplace/entities/claim/model';
import type { Listing } from '@marketplace/entities/listing/model';
import { Order, canReturnOrder } from '@marketplace/entities/order/model';

/** What only the buyer can do. */
export type WaitingKind =
  | 'answer-claim'
  | 'pay-lot'
  | 'pay'
  | 'pick-up'
  | 'report-late'
  | 'last-days-to-return';

export interface WaitingTask {
  readonly id: string;
  readonly kind: WaitingKind;
  /** What it is about, such as the name of what was bought. */
  readonly about: string;
  /** More about it, such as what somebody complained about. */
  readonly detail?: string;
  readonly picture?: Picture;
  /** Where it is done. */
  readonly path: string;
  readonly params: Readonly<Record<string, string>>;
  /** The last day for it. */
  readonly until?: string;
}

const DAY = 86_400_000;
const RETURN_DAYS = 30;
const LAST_DAYS = 5;

const nameOf = ({ lines, number }: Order) => lines[0]?.listingName ?? number;

const dueAt = ({ placedAt, expectedAt = placedAt }: Order) =>
  Date.parse(expectedAt);

function taskFor(order: Order, now: Date): WaitingTask | undefined {
  const task = {
    id: `order-${order.id}`,
    about: nameOf(order),
    picture: order.lines[0]?.picture,
    params: { orderId: order.id },
  };
  const page = `orders/history/order/${order.id}`;
  if (order.status === 'placed') {
    return { ...task, kind: 'pay', path: page, params: {} };
  }
  if (order.status === 'ready') {
    return { ...task, kind: 'pick-up', path: 'orders/handover' };
  }
  if (order.status === 'shipped' && now.getTime() - dueAt(order) > DAY) {
    return { ...task, kind: 'report-late', path: 'orders/delivery' };
  }
  const lastDay = dueAt(order) + RETURN_DAYS * DAY;
  if (
    canReturnOrder(order, now) &&
    lastDay - now.getTime() <= LAST_DAYS * DAY
  ) {
    return {
      ...task,
      kind: 'last-days-to-return',
      path: 'orders/returns',
      until: new Date(lastDay).toISOString(),
    };
  }
  return undefined;
}

const ORDER_OF_KINDS: readonly WaitingKind[] = [
  'answer-claim',
  'pay-lot',
  'report-late',
  'pay',
  'last-days-to-return',
  'pick-up',
];

export interface Waiting {
  readonly orders: readonly Order[];
  readonly claims: readonly Claim[];
  /** Those that won an auction. */
  readonly bids?: readonly Bid[];
  /** What they won, for its pictures. */
  readonly lots?: readonly Listing[];
}

/** Everything that stands still until its buyer does something, the most pressing first. */
export function waitingForYou(
  { orders, claims, bids = [], lots = [] }: Waiting,
  now = new Date(),
): readonly WaitingTask[] {
  const won = bids
    .filter(({ status }) => status === 'won')
    .map(
      ({ id, listingId, listingName }): WaitingTask => ({
        id: `bid-${id}`,
        kind: 'pay-lot',
        about: listingName,
        picture: lots.find((lot) => lot.id === listingId)?.pictures[0],
        path: 'purchase/checkout',
        params: { bidId: id },
      }),
    );
  const answers = claims
    .filter((claim) => whoseTurn(claim) === 'buyer')
    .map((claim): WaitingTask => {
      const order = orders.find(({ id }) => id === claim.orderId);
      return {
        id: `claim-${claim.id}`,
        kind: 'answer-claim',
        about: order ? nameOf(order) : claim.subject,
        detail: order && claim.subject,
        picture: order?.lines[0]?.picture,
        path: `orders/claims/claim/${claim.id}`,
        params: {},
        until: claim.answerBy,
      };
    });
  return [
    ...answers,
    ...won,
    ...orders.flatMap((order) => taskFor(order, now) ?? []),
  ].toSorted(
    (one, other) =>
      ORDER_OF_KINDS.indexOf(one.kind) - ORDER_OF_KINDS.indexOf(other.kind) ||
      (one.until ?? '').localeCompare(other.until ?? ''),
  );
}

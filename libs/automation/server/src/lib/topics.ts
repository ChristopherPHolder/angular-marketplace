import type { Change } from './automation-world';

/** For these reasons a claim is about sending something back. */
const RETURNS: readonly unknown[] = [
  'changed-mind',
  'damaged',
  'not-as-described',
];

/** What a change is called by a workflow that waits for it. Nothing, when none can. */
export function topicOf({ kind, item, before }: Change): string | undefined {
  const became = (status: string) =>
    item['status'] === status && before?.['status'] !== status;
  switch (kind) {
    case 'order':
      if (!before) return 'order.placed';
      if (became('cancelled')) return 'order.cancelled';
      return became('shipped') ? 'order.shipped' : undefined;
    case 'claim':
      if (before) return undefined;
      return RETURNS.includes(item['reason'])
        ? 'return.requested'
        : 'claim.opened';
    case 'offer':
      return before ? undefined : 'offer.received';
    case 'review':
      return before ? undefined : 'review.posted';
    case 'case':
      return before ? undefined : 'case.opened';
    case 'listing':
      return became('live') ? 'listing.published' : undefined;
    case 'stock-item':
      // Only when it gets low, not again for every piece that is taken after that.
      return isLow(item) && !(before && isLow(before))
        ? 'stock.low'
        : undefined;
    default:
      return undefined;
  }
}

const isLow = (item: Change['item']) =>
  Number(item['quantity']) <= Number(item['reorderAt']);

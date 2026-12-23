import type { PriceList } from './price-list';
import type { PriceListStatus } from './price-list-options';

/** What to call one, in a list or a page title. */
export function priceListTitle(priceList: PriceList): string {
  return priceList.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PriceListStatus, readonly PriceListStatus[]>> = {
  draft: ['active'],
  active: ['expired', 'draft'],
  expired: ['draft'],
};

const OPEN: readonly PriceListStatus[] = ['draft'];

export function nextPriceListStatuses({
  status,
}: Pick<PriceList, 'status'>): readonly PriceListStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPriceListBecome(
  { status }: Pick<PriceList, 'status'>,
  next: PriceListStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPriceListOpen({
  status,
}: Pick<PriceList, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function priceListProblem({
  status,
  entries,
}: Pick<PriceList, 'status' | 'entries'>): string | undefined {
  return status === 'active' && !entries.length
    ? 'Add a price first'
    : undefined;
}

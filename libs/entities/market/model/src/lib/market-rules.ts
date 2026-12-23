import type { Market } from './market';
import type { MarketStatus } from './market-options';

/** What to call one, in a list or a page title. */
export function marketTitle(tradingMarket: Market): string {
  return tradingMarket.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<MarketStatus, readonly MarketStatus[]>> = {
  draft: ['live', 'closed'],
  live: ['maintenance', 'closed'],
  maintenance: ['live', 'closed'],
  closed: ['live'],
};

const OPEN: readonly MarketStatus[] = ['draft', 'live', 'maintenance'];

export function nextMarketStatuses({
  status,
}: Pick<Market, 'status'>): readonly MarketStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canMarketBecome(
  { status }: Pick<Market, 'status'>,
  next: MarketStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isMarketOpen({ status }: Pick<Market, 'status'>): boolean {
  return OPEN.includes(status);
}

/** During maintenance people still see a page, but can't do anything. */
export function canBeVisited({ status }: Market): boolean {
  return status === 'live' || status === 'maintenance';
}

/** `purchase` stands for everything in it. */
export function hasModule({ modules }: Market, module: string): boolean {
  return modules.some((one) => one === module || one.startsWith(`${module}/`));
}

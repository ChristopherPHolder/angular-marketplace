import {
  Order,
  OrderStatus,
  canOrderBecome,
  nextOrderStatuses,
} from '@marketplace/entities/order/model';
import type { Deadline } from '@marketplace/core/configuration/util';
import { Item, OpenMarket } from '@marketplace/server/open-market';
import type { EntityChange } from './entity-routes';

const DAY = 86_400_000;
/** Often enough for deadlines in days. */
const EVERY = 600_000;

type Sale = Item & Order;

export interface LateSalesOptions {
  readonly markets: ReadonlyMap<string, OpenMarket>;
  readonly onChange: (change: EntityChange) => void;
  /** Tells whoever has to do something next. */
  readonly remind: (market: OpenMarket, order: Item) => Promise<void>;
  readonly report: (error: unknown, what: string) => void;
}

/**
 * Sales that stand still longer than their market allows. A real market has a
 * queue for this. Here one server looks at all of them now and then.
 */
export class LateSales {
  /** Nobody is reminded twice of the same. */
  private readonly reminded = new Set<string>();

  constructor(private readonly options: LateSalesOptions) {}

  /** @returns what stops it again */
  start(): () => void {
    const timer = setInterval(() => void this.look(), EVERY);
    timer.unref();
    return () => clearInterval(timer);
  }

  async look(now = new Date()): Promise<void> {
    for (const market of this.options.markets.values()) {
      try {
        await this.lookAt(market, now);
      } catch (error) {
        this.options.report(error, 'looking for late sales');
      }
    }
  }

  private async lookAt(market: OpenMarket, now: Date): Promise<void> {
    const { deadlines = {} } = market.configuration.selling ?? {};
    if (!Object.keys(deadlines).length) return;
    for (const item of await market.data.all('order')) {
      const order = item as Sale;
      const deadline = deadlines[order.status];
      if (!deadline) continue;
      const waits = now.getTime() - waitingSince(market, order);
      if (waits < deadline.days * DAY) continue;
      const next = nextFor(order, deadline);
      if (!next) await this.remind(market, order);
      else if (canOrderBecome(order, next))
        await this.move(market, order, next);
    }
  }

  private async move(market: OpenMarket, before: Sale, status: string) {
    const item = await market.data.change('order', before.id, { status });
    market.history.changed({ kind: 'order', item }, before);
    this.options.onChange({ market, kind: 'order', item, before, visitor: {} });
  }

  private async remind(market: OpenMarket, order: Sale) {
    const key = `${market.configuration.market} ${order.id} ${order.status}`;
    if (this.reminded.has(key)) return;
    this.reminded.add(key);
    await this.options.remind(market, order);
  }
}

/**
 * Since it got to where it is. Never longer than the deadline exists: a new one
 * doesn't cancel everything that was fine until yesterday.
 */
function waitingSince({ history, versions }: OpenMarket, order: Sale): number {
  const moved = history
    .of('order', order.id)
    .find(({ changes = [] }) =>
      changes.some(({ field }) => field === 'status'),
    );
  const ruled = versions.versions.find(({ sections }) =>
    sections.includes('selling'),
  );
  return Math.max(
    Date.parse(moved?.at ?? order.placedAt),
    ruled ? Date.parse(ruled.publishedAt) : 0,
  );
}

/** What it becomes by itself. Nothing, when somebody only hears about it. */
function nextFor(order: Sale, { then }: Deadline): OrderStatus | undefined {
  if (then === 'remind') return undefined;
  if (then === 'cancel') return 'cancelled';
  const next = nextOrderStatuses(order);
  // Nothing is sent to somebody who comes to get it.
  return order.deliveryMode === 'pickup' && next.includes('ready')
    ? 'ready'
    : next[0];
}

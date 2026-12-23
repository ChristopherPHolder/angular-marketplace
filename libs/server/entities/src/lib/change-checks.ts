import { Body } from '@marketplace/server/http';
import { Item, OpenMarket } from '@marketplace/server/open-market';
import { Visitor } from '@marketplace/server/session';

/** What somebody wants to do on a page. Nothing of it is stored yet. */
export interface ChangeWish {
  readonly market: OpenMarket;
  readonly kind: string;
  /** Nothing, when it is new. */
  readonly before?: Item;
  /** Nothing, when it goes away. */
  readonly changes?: Body;
  readonly visitor: Visitor;
}

/** Fails to refuse. Answers what is stored instead, or nothing to leave it as it is. */
export type CheckChange = (
  wish: ChangeWish,
) => Body | undefined | Promise<Body | undefined>;

/**
 * What the rules of a kind can't say, because it depends on the market or on
 * what else is in the same thing. Asked after them, so never instead of them.
 */
export class ChangeChecks {
  private readonly checks = new Map<string, CheckChange[]>();

  add(kind: string, check: CheckChange): void {
    this.checks.set(kind, [...(this.checks.get(kind) ?? []), check]);
  }

  /** @returns what to store */
  async ask(wish: ChangeWish): Promise<Body> {
    let { changes } = wish;
    for (const check of this.checks.get(wish.kind) ?? []) {
      changes = (await check({ ...wish, changes })) ?? changes;
    }
    return changes ?? {};
  }
}

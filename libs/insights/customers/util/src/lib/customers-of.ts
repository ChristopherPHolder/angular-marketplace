import type { Picture } from '@marketplace/core/media/util';
import { type Order, isSold } from '@marketplace/entities/order/model';
import { groupBy, indexBy } from '@marketplace/toolkit/collections';

/** What somebody bought last, as pictures. */
const MOST_PICTURES = 4;
const DAY = 86_400_000;
/** Whoever bought nothing for so long may have forgotten the shop. */
const QUIET_DAYS = 60;

/** Somebody who bought from a shop, and what the shop knows about it. */
export interface Customer {
  readonly id: string;
  readonly name: string;
  readonly orders: number;
  readonly spent: number;
  readonly firstAt: string;
  readonly lastAt: string;
  readonly lastOrderId: string;
  readonly bought: readonly {
    readonly name: string;
    readonly picture?: Picture;
  }[];
}

export interface CustomerSums {
  readonly customers: number;
  readonly cameBack: number;
  readonly spent: number;
  /** What those who came back spent, all their orders together. */
  readonly spentByThem: number;
}

export type CustomerGroup = 'all' | 'back' | 'quiet';
export type CustomerOrder = '-spent' | '-lastAt' | '-orders' | 'name';

/** Everybody who bought something, whoever bought last first. */
export function customersOf(orders: readonly Order[]): readonly Customer[] {
  const newest = orders
    .filter(isSold)
    .toSorted((a, b) => b.placedAt.localeCompare(a.placedAt));
  return [...groupBy(newest, ({ buyerId }) => buyerId)].map(([id, theirs]) => {
    const last = theirs[0];
    const things = indexBy(
      theirs.flatMap(({ lines }) => lines),
      ({ listingId }) => listingId,
    );
    return {
      id,
      name: last.buyerName,
      orders: theirs.length,
      spent: theirs.reduce((sum, { subtotal }) => sum + subtotal.amount, 0),
      firstAt: theirs[theirs.length - 1].placedAt,
      lastAt: last.placedAt,
      lastOrderId: last.id,
      bought: [...things.values()]
        .slice(0, MOST_PICTURES)
        .map(({ listingName: name, picture }) => ({ name, picture })),
    };
  });
}

export function sumsOf(customers: readonly Customer[]): CustomerSums {
  const back = customers.filter(hasComeBack);
  return {
    customers: customers.length,
    cameBack: back.length,
    spent: moneyOf(customers),
    spentByThem: moneyOf(back),
  };
}

export function inGroup(
  customer: Customer,
  group: CustomerGroup,
  now: Date,
): boolean {
  if (group === 'back') return hasComeBack(customer);
  if (group === 'quiet') {
    return now.getTime() - Date.parse(customer.lastAt) > QUIET_DAYS * DAY;
  }
  return true;
}

export function inOrder(
  customers: readonly Customer[],
  order: CustomerOrder,
): readonly Customer[] {
  return customers.toSorted((a, b) => {
    const byName = a.name.localeCompare(b.name);
    switch (order) {
      case 'name':
        return byName;
      case '-lastAt':
        return b.lastAt.localeCompare(a.lastAt);
      case '-orders':
        return b.orders - a.orders || b.spent - a.spent || byName;
      case '-spent':
        return b.spent - a.spent || byName;
    }
  });
}

const hasComeBack = ({ orders }: Customer) => orders > 1;
const moneyOf = (customers: readonly Customer[]) =>
  customers.reduce((sum, { spent }) => sum + spent, 0);

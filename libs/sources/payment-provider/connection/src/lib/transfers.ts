import type { Book } from '@marketplace/sources/made-up/stand-in';

import { numberIn } from '@marketplace/sources/made-up/stand-in';
import { Minor, toMinor, toSeconds } from './formats';

/** What a seller earned, on its way to them. */
export interface Transfer {
  readonly id: string;
  readonly status: string;
  readonly reference: string;
  readonly destination: string;
  readonly destination_name: string;
  readonly amount_gross: Minor;
  readonly application_fee: Minor;
  readonly amount_net: Minor;
  readonly charges_count: number;
  readonly bank_account: string;
  readonly method: string;
  readonly period_start: number;
  readonly period_end: number;
  readonly created: number;
  readonly arrival_date: number | null;
}

/** What can be said about one. The rest is up to them. */
export type TransferInput = Omit<
  Transfer,
  | 'id'
  | 'reference'
  | 'destination_name'
  | 'application_fee'
  | 'amount_net'
  | 'charges_count'
  | 'created'
>;

/** What is there on the first day. */
export function firstTransfers({
  world,
  chance,
  at,
  money,
}: Book): readonly Transfer[] {
  return world.sellers.map((seller, index) => {
    const gross = chance.between(120, 4_800);
    const fees = Math.round(gross * 8) / 100;
    const sellerId = seller.id;
    return {
      id: `tr_${index + 1}`,
      status: chance.weighted({
        paid: 6,
        in_transit: 2,
        pending: 2,
        on_hold: 1,
      }),
      reference: `U-${2_200 + index}`,
      destination: sellerId,
      destination_name: world.nameOf('seller', sellerId) ?? '',
      amount_gross: toMinor(money(gross)),
      application_fee: toMinor(money(fees)),
      amount_net: toMinor(money(gross - fees)),
      charges_count: chance.between(1, 90),
      bank_account: chance.pick([
        'Account ending in 204',
        'Account ending in 771',
      ]),
      method: chance.pick(['standard', 'instant']),
      period_start: toSeconds(at(-chance.mostlyLow(31, 60))),
      period_end: toSeconds(at(-chance.mostlyLow(8, 30))),
      created: toSeconds(at(-chance.mostlyLow(3, 7))),
      arrival_date: chance.happens(0.6)
        ? toSeconds(at(chance.between(1, 4)))
        : null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newTransfer(
  input: TransferInput,
  id: string,
  { world, at, money }: Book,
): Transfer {
  const gross = input.amount_gross.value / 100;
  return {
    reference: `U-${numberIn(id)}`,
    destination_name:
      world.nameOf('seller', input.destination) ?? input.destination,
    application_fee: toMinor(money(gross * 0.08)),
    amount_net: toMinor(money(gross * 0.92)),
    charges_count: 0,
    created: toSeconds(at(0)),
    ...input,
    id,
  };
}

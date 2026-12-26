import type { Book } from '@marketplace/sources/made-up/stand-in';

import { Decimal, toDecimal } from './formats';

/** What a transport would cost. */
export interface Rate {
  readonly id: string;
  readonly Status: string;
  readonly ServiceName: string;
  readonly CarrierName: string;
  readonly ServiceType: string;
  readonly CustomerRef: string;
  readonly CustomerText: string;
  readonly GoodsRef: string | null;
  readonly GoodsText: string | null;
  readonly Price: Decimal;
  readonly MonthlyPrice: Decimal | null;
  readonly InterestRate: number | null;
  readonly TermMonths: number | null;
  readonly Extras: readonly string[];
  readonly Terms: string | null;
  readonly CalculatedAt: string;
  readonly ExpiresAt: string;
}

/** What can be said about one. The rest is up to them. */
export type RateInput = Omit<
  Rate,
  'id' | 'CustomerText' | 'GoodsText' | 'CalculatedAt'
>;

/** What is there on the first day. */
export function firstRates({
  world,
  chance,
  at,
  money,
}: Book): readonly Rate[] {
  return Array.from({ length: 45 }, (_, index) => index).map((_, index) => {
    const customerId = world.somebody(chance).id;
    const listingId = chance.pick(world.listings).id;
    return {
      id: `R${index + 1}`,
      Status: chance.weighted({
        Offered: 5,
        Requested: 1,
        Accepted: 2,
        Expired: 1,
      }),
      ServiceName: chance.pick([
        'Door to door',
        'To the nearest depot',
        'Two people carry it in',
        'Overnight',
      ]),
      CarrierName: chance.pick(['Swift Parcel', 'Heavy Haul', 'Bike Courier']),
      ServiceType: chance.weighted({ Transport: 1 }),
      CustomerRef: customerId,
      CustomerText: world.nameOf('user', customerId) ?? '',
      GoodsRef: listingId ? listingId : null,
      GoodsText: listingId ? (world.nameOf('listing', listingId) ?? '') : null,
      Price: toDecimal(money(chance.between(12, 480))),
      MonthlyPrice: null,
      InterestRate: null,
      TermMonths: null,
      Extras: chance.some(
        ['Pickup', 'Insurance', 'A call before', 'Two people'],
        2,
      ),
      Terms: chance.happens(0.6)
        ? chance.pick([
            'Subject to a short check.',
            'Valid within the country.',
          ])
        : null,
      CalculatedAt: at(-chance.mostlyLow(0, 20)),
      ExpiresAt: at(chance.between(1, 30)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newRate(
  input: RateInput,
  id: string,
  { world, at }: Book,
): Rate {
  return {
    CustomerText: world.nameOf('user', input.CustomerRef) ?? input.CustomerRef,
    GoodsText: input.GoodsRef
      ? (world.nameOf('listing', input.GoodsRef) ?? input.GoodsRef)
      : null,
    CalculatedAt: at(0),
    ...input,
    id,
  };
}

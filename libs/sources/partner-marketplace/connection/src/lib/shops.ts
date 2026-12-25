import type { Book } from '@marketplace/sources/made-up/stand-in';

import { toMillis } from './formats';

/** Somebody who sells on their side. */
export interface PartnerShop {
  readonly id: string;
  readonly status: string;
  readonly name: string;
  readonly ownerRef: string;
  readonly ownerName: string;
  readonly shopType: string;
  readonly logoUrl: string | null;
  readonly coverUrl: string | null;
  readonly story: string | null;
  readonly strengths: readonly string[];
  readonly addressRef: string | null;
  readonly addressText: string | null;
  readonly town: string;
  readonly stars: number;
  readonly starCount: number;
  readonly soldCount: number;
  readonly replyHours: number;
  readonly checked: boolean;
  readonly since: number;
}

/** What is there on the first day. */
export function firstShops({
  world,
  chance,
  at,
}: Book): readonly PartnerShop[] {
  return world.sellers.map((seller, index) => {
    const userId = seller.userId;
    const addressId = seller.addressId;
    return {
      id: `s${index + 1}`,
      status: chance.weighted({ open: 12, onHoliday: 1 }),
      name: seller.name,
      ownerRef: userId,
      ownerName: world.nameOf('user', userId) ?? '',
      shopType: seller.kind === 'private' ? 'private' : 'business',
      logoUrl: null,
      coverUrl: null,
      story: chance.happens(0.6)
        ? chance.pick([
            'A family business since 1987. Everything is checked before it leaves.',
            'Small, careful and quick to answer.',
          ])
        : null,
      strengths: chance.some(
        [
          'Fast answers',
          'Careful packing',
          'Rare pieces',
          'Repairs',
          'Home delivery',
        ],
        2,
      ),
      addressRef: addressId ? addressId : null,
      addressText: addressId
        ? (world.nameOf('address', addressId) ?? '')
        : null,
      town: seller.city.name,
      stars: chance.between(34, 50) / 10,
      starCount: chance.between(0, 800),
      soldCount: chance.between(0, 4000),
      replyHours: chance.between(1, 48),
      checked: chance.happens(0.6),
      since: toMillis(at(-chance.mostlyLow(0, 2500))),
    };
  });
}

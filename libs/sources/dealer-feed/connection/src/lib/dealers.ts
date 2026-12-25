import type { Book } from '@marketplace/sources/made-up/stand-in';

import { toPiped, toDigits, toYesNo, toDotted } from './formats';

/** A dealer. */
export interface DealerRow {
  readonly id: string;
  readonly STATUS: string;
  readonly DEALER_NAME: string;
  readonly CONTACT_NO: string;
  readonly CONTACT_NAME: string;
  readonly DEALER_TYPE: string;
  readonly LOGO: string | null;
  readonly COVER: string | null;
  readonly TEXT: string | null;
  readonly SERVICES: string;
  readonly ADDRESS_NO: string | null;
  readonly ADDRESS_TEXT: string | null;
  readonly CITY: string;
  readonly STARS: string;
  readonly STAR_COUNT: string;
  readonly SOLD: string;
  readonly REPLY_HOURS: string;
  readonly CHECKED: 'Y' | 'N';
  readonly DEALER_SINCE: string;
}

/** What is there on the first day. */
export function firstDealers({
  world,
  chance,
  at,
}: Book): readonly DealerRow[] {
  return world.sellers.map((seller, index) => {
    const userId = seller.userId;
    const addressId = seller.addressId;
    return {
      id: String(index + 1),
      STATUS: chance.weighted({ OPEN: 14, CLOSED_FOR_NOW: 1 }),
      DEALER_NAME: seller.name,
      CONTACT_NO: userId,
      CONTACT_NAME: world.nameOf('user', userId) ?? '',
      DEALER_TYPE: 'DEALER',
      LOGO: null,
      COVER: null,
      TEXT: chance.happens(0.6)
        ? chance.pick([
            'A family business since 1987. Everything is checked before it leaves.',
            'Small, careful and quick to answer.',
          ])
        : null,
      SERVICES: toPiped(
        chance.some(
          [
            'Fast answers',
            'Careful packing',
            'Rare pieces',
            'Repairs',
            'Home delivery',
          ],
          2,
        ),
      ),
      ADDRESS_NO: addressId ? addressId : null,
      ADDRESS_TEXT: addressId
        ? (world.nameOf('address', addressId) ?? '')
        : null,
      CITY: seller.city.name,
      STARS: toDigits(chance.between(34, 50) / 10),
      STAR_COUNT: toDigits(chance.between(0, 800)),
      SOLD: toDigits(chance.between(0, 4000)),
      REPLY_HOURS: toDigits(chance.between(1, 48)),
      CHECKED: toYesNo(chance.happens(0.6)),
      DEALER_SINCE: toDotted(at(-chance.mostlyLow(0, 2500))),
    };
  });
}

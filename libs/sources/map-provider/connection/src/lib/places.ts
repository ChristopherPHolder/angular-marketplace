import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';
import { Position, toPosition } from './formats';

/** An address somebody saved. */
export interface SavedPlace {
  readonly id: string;
  readonly nickname: string;
  readonly owner_ref: string;
  readonly owner_name: string;
  readonly addressee: string;
  readonly line_1: string;
  readonly line_2: string | null;
  readonly postcode: string;
  readonly locality: string;
  readonly country_code: string;
  readonly contact_phone: string | null;
  readonly position: Position | null;
  readonly purpose: string;
  readonly is_default: boolean;
  readonly courier_note: string | null;
}

/** What can be said about one. The rest is up to them. */
export type SavedPlaceInput = Omit<SavedPlace, 'id' | 'owner_name'>;

/** What is there on the first day. */
export function firstPlaces({ world, chance }: Book): readonly SavedPlace[] {
  return world.addresses.map((address) => {
    const userId = address.userId;
    return {
      id: `pl_${ownNumber(address.id)}`,
      nickname: address.label,
      owner_ref: userId,
      owner_name: world.nameOf('user', userId) ?? '',
      addressee: world.nameOf('user', address.userId) ?? address.label,
      line_1: address.street,
      line_2: chance.happens(0.6)
        ? chance.pick(['2nd floor', 'Back entrance', 'Door 7'])
        : null,
      postcode: address.city.postalCode,
      locality: address.city.name,
      country_code: address.city.country,
      contact_phone: chance.happens(0.6) ? chance.pick(['+00 555 0122']) : null,
      position: toPosition(address.city.coordinates),
      purpose: chance.weighted({ SHIP_TO: 8, BILL_TO: 2, COLLECT_FROM: 1 }),
      is_default: chance.happens(0.6),
      courier_note: chance.happens(0.6)
        ? chance.pick(['Ring twice', 'Leave it with the neighbour'])
        : null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newSavedPlace(
  input: SavedPlaceInput,
  id: string,
  { world }: Book,
): SavedPlace {
  return {
    owner_name: world.nameOf('user', input.owner_ref) ?? input.owner_ref,
    ...input,
    id,
  };
}

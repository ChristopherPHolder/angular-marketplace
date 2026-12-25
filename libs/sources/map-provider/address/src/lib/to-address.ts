import { ourWord } from '@marketplace/core/sources/util';
import {
  SavedPlace,
  SavedPlaceInput,
  fromOwnId,
  fromPosition,
  toPosition,
} from '@marketplace/sources/map-provider/connection';
import type {
  Address,
  AddressDraft,
} from '@marketplace/entities/address/model';

/** What they call it. */
const USE_WORDS: Readonly<Record<Address['use'], string>> = {
  delivery: 'SHIP_TO',
  billing: 'BILL_TO',
  pickup: 'COLLECT_FROM',
};

/** An address somebody saved. As an address of ours. */
export function toAddress(savedPlace: SavedPlace): Address {
  return {
    id: fromOwnId(savedPlace.id),
    label: savedPlace.nickname,
    userId: savedPlace.owner_ref,
    userName: savedPlace.owner_name,
    recipient: savedPlace.addressee,
    street: savedPlace.line_1,
    extra: savedPlace.line_2 ?? undefined,
    postalCode: savedPlace.postcode,
    city: savedPlace.locality,
    country: savedPlace.country_code,
    phone: savedPlace.contact_phone ?? undefined,
    coordinates:
      savedPlace.position === null
        ? undefined
        : fromPosition(savedPlace.position),
    use: ourWord(USE_WORDS, savedPlace.purpose, 'delivery'),
    preferred: savedPlace.is_default,
    instructions: savedPlace.courier_note ?? undefined,
  };
}

export function fromAddress(address: AddressDraft): SavedPlaceInput {
  return {
    nickname: address.label,
    owner_ref: address.userId,
    addressee: address.recipient,
    line_1: address.street,
    line_2: address.extra ?? null,
    postcode: address.postalCode,
    locality: address.city,
    country_code: address.country,
    contact_phone: address.phone ?? null,
    position:
      address.coordinates === undefined
        ? null
        : toPosition(address.coordinates),
    purpose: USE_WORDS[address.use],
    is_default: address.preferred,
    courier_note: address.instructions ?? null,
  };
}

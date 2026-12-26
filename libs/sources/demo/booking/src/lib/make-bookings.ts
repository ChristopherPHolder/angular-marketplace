import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, streetNames } from '@marketplace/sources/made-up/world';
import type { Booking } from '@marketplace/entities/booking/model';

/** Without what is worked out each time: names that follow from the rest. */
export type BookingRecord = Omit<Booking, 'listingName' | 'guestName'>;

/** Bookings on the first day, the same ones every time the server starts. */
export function makeBookings(
  demo: DemoStart,
  chance: Chance,
): readonly BookingRecord[] {
  const listings = demo.world.listings.filter(
    ({ saleMode }) => saleMode !== 'auction',
  );
  return count(90, (number) => {
    const {
      id: listingId,
      saleMode,
      price,
      city,
    } = chance.pick(listings.length ? listings : demo.world.listings);
    const kind =
      saleMode === 'booking'
        ? 'stay'
        : chance.pick(['viewing', 'reservation', 'appointment'] as const);
    const starts = Math.floor(chance.next() * 90) - 30;
    const hour = chance.between(9, 17);
    const days = kind === 'stay' ? chance.between(2, 9) : 0;
    const isOver = starts + days < 0;
    const total = kind === 'stay' ? price.amount * days : undefined;
    return {
      id: `demo:${number}`,
      status: isOver
        ? chance.weighted({ completed: 8, missed: 1, cancelled: 1 })
        : chance.weighted({ confirmed: 6, requested: 3, declined: 1 }),
      listingId,
      guestId: demo.world.somebody(chance).id,
      kind,
      startsAt: demo.atHour(hour, starts),
      endsAt: demo.atHour(days ? hour : hour + 1, starts + days),
      people: chance.between(1, kind === 'stay' ? 6 : 2),
      total: total ? demo.money(total) : undefined,
      deposit: total ? demo.money(total * 0.2) : undefined,
      place: `${chance.pick(streetNames(demo.world.language))}, ${city.name}`,
      note: chance.happens(0.3)
        ? chance.pick([
            'We arrive by train.',
            'Can we bring a dog?',
            'I have been there before.',
          ])
        : undefined,
      bookedAt: demo.at(Math.min(starts, 0) - chance.mostlyLow(1, 20)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));

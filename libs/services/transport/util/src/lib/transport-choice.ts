import {
  Day,
  DayRange,
  addDays,
  isDay,
  weekdayOf,
} from '@marketplace/toolkit/dates';
import { Coordinates } from '@marketplace/toolkit/geometry';
import {
  CARRIAGE_SERVICES,
  CarriagePrice,
  CarriageService,
  carriagePrices,
} from './carriage';
import { roadKilometers } from './road';

export interface CarriagePlace {
  readonly label: string;
  readonly coordinates: Coordinates;
}

/** What has to go where, and how soon. */
export interface TransportChoice {
  readonly from: CarriagePlace;
  readonly to: CarriagePlace;
  readonly kilograms: number;
  readonly canRoll: boolean;
  readonly hasStairs: boolean;
  readonly service: CarriageService['id'];
  /** Only for who chooses the day. */
  readonly day?: Day;
}

/** What the chosen service costs. `undefined` when it is too heavy for the road. */
export function priceOfTransport(
  choice: TransportChoice,
): CarriagePrice | undefined {
  return pricesFor(choice).find(({ service }) => service.id === choice.service);
}

export function pricesFor(
  choice: Pick<
    TransportChoice,
    'from' | 'to' | 'kilograms' | 'canRoll' | 'hasStairs'
  >,
): readonly CarriagePrice[] {
  return carriagePrices({ ...choice, kilometers: kilometersOf(choice) });
}

export function kilometersOf({
  from,
  to,
}: Pick<TransportChoice, 'from' | 'to'>): number {
  return roadKilometers(from.coordinates, to.coordinates);
}

export function carriageService(id: string | undefined): CarriageService {
  return CARRIAGE_SERVICES.find((one) => one.id === id) ?? CARRIAGE_SERVICES[0];
}

const SUNDAY = 7;
const DAYS_OF_A_TOUR = 10;
const LONGEST_AHEAD = 60;

/** From when to when somebody comes. Nobody drives on Sundays. */
export function carriageDays(
  { service, day }: Pick<TransportChoice, 'service' | 'day'>,
  today: Day,
): DayRange {
  const first = nextDrivingDay(addDays(today, 1));
  if (service === 'tomorrow') return { from: first, to: first };
  if (service === 'tour') {
    return { from: first, to: nextDrivingDay(addDays(today, DAYS_OF_A_TOUR)) };
  }
  const { from, to } = bookableDays(today);
  const chosen =
    day && isDay(day) && day >= from && day <= to ? nextDrivingDay(day) : from;
  return { from: chosen, to: chosen };
}

/** The days somebody can choose from. The day before a driver has their tour. */
export function bookableDays(today: Day): DayRange {
  return {
    from: nextDrivingDay(addDays(today, 2)),
    to: addDays(today, LONGEST_AHEAD),
  };
}

function nextDrivingDay(day: Day): Day {
  return weekdayOf(day) === SUNDAY ? addDays(day, 1) : day;
}

/** `Mill lane 4@47.12,9.98`, short enough for an address. */
export function writePlace({ label, coordinates }: CarriagePlace): string {
  const { latitude, longitude } = coordinates;
  return `${label}@${latitude.toFixed(4)},${longitude.toFixed(4)}`;
}

export function readPlace(text: string): CarriagePlace | undefined {
  const [, label, latitude, longitude] =
    /^(.+)@(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec(text) ?? [];
  if (!label || Math.abs(+latitude) > 90 || Math.abs(+longitude) > 180) {
    return undefined;
  }
  return {
    label,
    coordinates: { latitude: +latitude, longitude: +longitude },
  };
}

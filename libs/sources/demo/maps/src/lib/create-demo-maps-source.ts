import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MapSource } from '@marketplace/core/maps/contract';
import type { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import type { DemoConnection } from '@marketplace/sources/demo/connection';
import { CITIES, City } from '@marketplace/sources/made-up/world';
import {
  Bounds,
  Coordinates,
  distanceBetween,
} from '@marketplace/toolkit/geometry';
import { boundsOfCity, shapesOf, streetsOf } from './city-map';

const MOST_ANSWERS = 8;
/** In meters. Further out there is only water. */
const NEARBY = 12_000;
/** In degrees. A map that shows more than this has no room for streets. */
const STREETS_UP_TO = 0.6;

/** The eight made-up cities of the demo, with streets and rivers to draw. */
export function createDemoMapsSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MapSource {
  const { addresses } = connection.market(market).world;

  return {
    async findPlaces({ text, near }) {
      const words = text
        .toLowerCase()
        .split(/[\s,]+/)
        .filter(Boolean);
      if (!words.length) return [];
      const known = [
        ...CITIES.map(cityPlace),
        ...CITIES.flatMap(streetPlaces),
        ...addresses.map(({ id, street, city }) => ({
          id,
          label: `${street}, ${city.postalCode} ${city.name}`,
          coordinates: onStreet(street, city),
        })),
      ];
      const found = known.filter(({ label }) => {
        const own = label.toLowerCase().split(/[\s,]+/);
        return words.every((word) => own.some((one) => one.startsWith(word)));
      });
      const unique = [
        ...new Map(found.map((place) => [place.label, place])).values(),
      ];
      return (
        near
          ? unique.sort(
              (one, other) =>
                distanceBetween(near, one.coordinates) -
                distanceBetween(near, other.coordinates),
            )
          : unique
      ).slice(0, MOST_ANSWERS);
    },

    async nameOf({ coordinates }) {
      const city = closest(CITIES, (one) => one.coordinates, coordinates);
      if (distanceBetween(city.coordinates, coordinates) > NEARBY)
        return undefined;
      return {
        ...closest(streetPlaces(city), (one) => one.coordinates, coordinates),
        coordinates,
      };
    },

    async shapesIn({ bounds }) {
      const isFar = bounds.north - bounds.south > STREETS_UP_TO;
      return CITIES.filter((city) => overlap(boundsOfCity(city), bounds))
        .flatMap(shapesOf)
        .filter(
          ({ kind }: MapShape) =>
            !isFar || kind === 'district' || kind === 'water',
        );
    },
  };
}

const cityPlace = (city: City): FoundPlace => ({
  id: `city:${city.name}`,
  label: `${city.name}, ${city.country}`,
  coordinates: city.coordinates,
  bounds: boundsOfCity(city),
});

const streetPlaces = (city: City): readonly FoundPlace[] =>
  streetsOf(city).map(({ name, points }) => ({
    id: `street:${city.name}:${name}`,
    label: `${name}, ${city.postalCode} ${city.name}`,
    coordinates: points[1],
  }));

/** Low numbers are at the start of a street, high ones at the end. */
function onStreet(address: string, city: City): Coordinates {
  const [, number, name] = /^(\d+) (.+)$/.exec(address) ?? [];
  const points = streetsOf(city).find((street) => street.name === name)?.points;
  return (
    points?.[Math.min(3, Math.floor(Number(number) / 25))] ?? city.coordinates
  );
}

function closest<T>(
  all: readonly T[],
  placeOf: (one: T) => Coordinates,
  to: Coordinates,
): T {
  return all.reduce((best, one) =>
    distanceBetween(placeOf(one), to) < distanceBetween(placeOf(best), to)
      ? one
      : best,
  );
}

function overlap(one: Bounds, other: Bounds): boolean {
  return (
    one.north >= other.south &&
    one.south <= other.north &&
    one.east >= other.west &&
    one.west <= other.east
  );
}

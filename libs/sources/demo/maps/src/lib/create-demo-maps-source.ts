import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MapSource } from '@marketplace/core/maps/contract';
import type { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import {
  type DemoConnection,
  type DemoMarket,
  recordsOf,
} from '@marketplace/sources/demo/connection';
import {
  CITIES,
  City,
  boundsOfCity,
  shapesOf,
  streetsOf,
} from '@marketplace/sources/made-up/world';
import {
  Bounds,
  Coordinates,
  distanceBetween,
} from '@marketplace/toolkit/geometry';
import { withoutAccents } from '@marketplace/toolkit/text';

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
  const demo = connection.market(market);
  const towns = townsIn(demo);
  if (towns) return onlyTowns(towns);
  // Streets are called what people there call them, whatever language somebody asks in.
  const { addresses, language } = demo.world;

  return {
    findPlaces: ({ text, near }) =>
      Effect.sync(() => {
        const known = [
          ...CITIES.map(cityPlace),
          ...CITIES.flatMap((city) => streetPlaces(city, language)),
          ...addresses.map(({ id, street, city }) => ({
            id,
            label: `${street}, ${city.postalCode} ${city.name}`,
            coordinates: onStreet(street, city, language),
          })),
        ];
        return bestOf(known, text, near);
      }),

    nameOf: ({ coordinates }) =>
      Effect.sync(() => {
        const city = closest(CITIES, (one) => one.coordinates, coordinates);
        if (distanceBetween(city.coordinates, coordinates) > NEARBY)
          return undefined;
        return {
          ...closest(
            streetPlaces(city, language),
            (one) => one.coordinates,
            coordinates,
          ),
          coordinates,
        };
      }),

    shapesIn: ({ bounds }) =>
      Effect.sync(() => {
        const isFar = bounds.north - bounds.south > STREETS_UP_TO;
        return CITIES.filter((city) => overlap(boundsOfCity(city), bounds))
          .flatMap((city) => shapesOf(city, language))
          .filter(
            ({ kind }: MapShape) =>
              !isFar || kind === 'district' || kind === 'water',
          );
      }),
  };
}

/** Those a market brought, or where its listings are. Otherwise there are made-up cities. */
function townsIn({
  seeds,
  world,
}: DemoMarket): readonly FoundPlace[] | undefined {
  const towns = seeds?.towns;
  if (towns === 'empty') return [];
  if (towns) return towns === 'made-up' ? undefined : towns;
  if (!recordsOf(seeds, 'listing')) return undefined;
  return world.listings.flatMap(({ city: { name, country, coordinates } }) =>
    coordinates
      ? { id: `town:${name}`, label: `${name}, ${country}`, coordinates }
      : [],
  );
}

/** Nobody has streets to draw for them. */
const onlyTowns = (known: readonly FoundPlace[]): MapSource => ({
  findPlaces: ({ text, near }) => Effect.sync(() => bestOf(known, text, near)),
  nameOf: ({ coordinates }) =>
    Effect.sync(() => {
      if (!known.length) return undefined;
      const town = closest(known, (one) => one.coordinates, coordinates);
      return distanceBetween(town.coordinates, coordinates) > NEARBY
        ? undefined
        : { ...town, coordinates };
    }),
  shapesIn: () => Effect.succeed([]),
});

/** Where every word somebody typed is the start of one, with or without accents. */
function bestOf(
  known: readonly FoundPlace[],
  text: string,
  near?: Coordinates,
): readonly FoundPlace[] {
  const words = wordsOf(text);
  if (!words.length) return [];
  const found = known.filter(({ label }) => {
    const own = wordsOf(label);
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
}

const wordsOf = (text: string): readonly string[] =>
  withoutAccents(text)
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);

const cityPlace = (city: City): FoundPlace => ({
  id: `city:${city.name}`,
  label: `${city.name}, ${city.country}`,
  coordinates: city.coordinates,
  bounds: boundsOfCity(city),
});

const streetPlaces = (city: City, language: string): readonly FoundPlace[] =>
  streetsOf(city, language).map(({ name, points }) => ({
    id: `street:${city.name}:${name}`,
    label: `${name}, ${city.postalCode} ${city.name}`,
    coordinates: points[1],
  }));

/** Low numbers are at the start of a street, high ones at the end. */
function onStreet(address: string, city: City, language: string): Coordinates {
  const [number] = /\d+/.exec(address) ?? [];
  const points = streetsOf(city, language).find(({ name }) =>
    address.includes(name),
  )?.points;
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

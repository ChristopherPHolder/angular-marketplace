import {
  CITIES,
  City,
  WorldShape,
  boundsOfCity,
  shapesOf,
  streetsOf,
} from '@marketplace/sources/made-up/world';
import { Bounds, distanceBetween } from '@marketplace/toolkit/geometry';
import type { GroundFeature, PlaceFeature } from './features';
import { fromPosition, toPosition } from './formats';

const MOST_ANSWERS = 8;
/** In meters. Further out there is only water. */
const NEARBY = 12_000;
/** In degrees. A map that shows more than this has no room for streets. */
const STREETS_UP_TO = 0.6;
const CLASSES = {
  district: 'boundary',
  water: 'water',
  park: 'green',
  road: 'highway',
} as const;

/** The made-up cities and their streets, for the stand-in. */
export function findFeatures(
  text: string,
  [longitude, latitude]: readonly number[],
  language: string,
): readonly PlaceFeature[] {
  const words = text
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
  if (!words.length) return [];
  const found = [
    ...CITIES.map(cityFeature),
    ...CITIES.flatMap((city) => streetFeatures(city, language)),
  ].filter(({ properties }) => {
    const own = properties.label.toLowerCase().split(/[\s,]+/);
    return words.every((word) => own.some((one) => one.startsWith(word)));
  });
  return (
    latitude === undefined ? found : closestFirst(found, [longitude, latitude])
  ).slice(0, MOST_ANSWERS);
}

export function featureAt(
  [longitude, latitude]: readonly number[],
  language: string,
): readonly PlaceFeature[] {
  const [city] = closestFirst(CITIES.map(cityFeature), [longitude, latitude]);
  if (distanceTo(city, [longitude, latitude]) > NEARBY) return [];
  return closestFirst(
    CITIES.flatMap((one) => streetFeatures(one, language)),
    [longitude, latitude],
  ).slice(0, 1);
}

export function groundIn(
  [west, south, east, north]: readonly number[],
  language: string,
): readonly GroundFeature[] {
  const isFar = north - south > STREETS_UP_TO;
  return CITIES.filter((city) =>
    overlap(boundsOfCity(city), { west, south, east, north }),
  )
    .flatMap((city) => shapesOf(city, language))
    .filter(({ kind }) => !isFar || kind === 'district' || kind === 'water')
    .map(groundFeature);
}

function cityFeature(city: City): PlaceFeature {
  const { north, south, east, west } = boundsOfCity(city);
  return {
    type: 'Feature',
    id: `place.${city.name}`,
    bbox: [west, south, east, north],
    geometry: { type: 'Point', coordinates: toPosition(city.coordinates) },
    properties: { label: `${city.name}, ${city.country}` },
  };
}

const streetFeatures = (city: City, language: string) =>
  streetsOf(city, language).map(
    ({ name, points }): PlaceFeature => ({
      type: 'Feature',
      id: `street.${city.name}.${name}`,
      geometry: { type: 'Point', coordinates: toPosition(points[1]) },
      properties: { label: `${name}, ${city.postalCode} ${city.name}` },
    }),
  );

function groundFeature({ kind, name, points }: WorldShape): GroundFeature {
  const line = points.map(toPosition);
  return {
    type: 'Feature',
    geometry:
      kind === 'road'
        ? { type: 'LineString', coordinates: line }
        : { type: 'Polygon', coordinates: [[...line, line[0]]] },
    properties: { class: CLASSES[kind], name },
  };
}

type Point = PlaceFeature['geometry']['coordinates'];

const distanceTo = ({ geometry }: PlaceFeature, point: Point) =>
  distanceBetween(fromPosition(geometry.coordinates), fromPosition(point));

const closestFirst = (all: readonly PlaceFeature[], point: Point) =>
  all.toSorted(
    (one, other) => distanceTo(one, point) - distanceTo(other, point),
  );

const overlap = (one: Bounds, other: Bounds) =>
  one.north >= other.south &&
  one.south <= other.north &&
  one.east >= other.west &&
  one.west <= other.east;

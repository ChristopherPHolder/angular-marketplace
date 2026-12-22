import type { Bounds, Coordinates } from '@marketplace/toolkit/geometry';
import { Chance } from './chance';
import { languageOf } from './languages';
import { City, streetNames } from './made-up-names';

/** A piece of the ground to draw. */
export interface WorldShape {
  readonly kind: 'district' | 'water' | 'park' | 'road';
  readonly name: string;
  readonly points: readonly Coordinates[];
}

/** Half the width of a city, in degrees. */
const SIZE = 0.05;

export const boundsOfCity = ({
  coordinates: { latitude, longitude },
}: City): Bounds => ({
  north: latitude + SIZE,
  south: latitude - SIZE,
  east: longitude + SIZE * 1.4,
  west: longitude - SIZE * 1.4,
});

export interface Street {
  readonly name: string;
  readonly points: readonly Coordinates[];
}

/** Twelve streets: six from west to east, six from north to south, none quite straight. */
export function streetsOf(city: City, language: string): readonly Street[] {
  const chance = new Chance(`streets of ${city.name}`);
  const { latitude, longitude } = city.coordinates;
  return streetNames(languageOf(language)).map((name, index) => {
    const isAcross = index % 2 === 0;
    const offset = (Math.floor(index / 2) - 2.5) * 0.35 * SIZE;
    const points = [-1, -0.4, 0.2, 1].map((along) => {
      const bend = (chance.next() - 0.5) * 0.2 * SIZE;
      return isAcross
        ? {
            latitude: latitude + offset + bend,
            longitude: longitude + along * SIZE * 1.4,
          }
        : {
            latitude: latitude + along * SIZE,
            longitude: longitude + (offset + bend) * 1.4,
          };
    });
    return { name, points };
  });
}

/** Water, parks and roads, drawn the same way every time. */
export function shapesOf(city: City, language: string): readonly WorldShape[] {
  const chance = new Chance(`ground of ${city.name}`);
  const { north, south, east, west } = boundsOfCity(city);
  const across = (share: number) => west + (east - west) * share;
  const down = (share: number) => north - (north - south) * share;
  const spot = (x: number, y: number): Coordinates => ({
    latitude: down(y),
    longitude: across(x),
  });
  const river = [0, 0.25, 0.5, 0.75, 1].map((x) => ({
    x,
    y: 0.62 + (chance.next() - 0.5) * 0.16,
  }));
  const patch = (x: number, y: number, size: number) =>
    [0, 1, 2, 3, 4, 5].map((corner) => {
      const angle = (corner / 6) * 2 * Math.PI;
      const reach = size * (0.8 + chance.next() * 0.4);
      return spot(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
    });
  return [
    {
      kind: 'district',
      name: city.name,
      points: [spot(0, 0), spot(1, 0), spot(1, 1), spot(0, 1)],
    },
    {
      kind: 'water',
      name: `${city.name} River`,
      points: [
        ...river.map(({ x, y }) => spot(x, y)),
        ...river.toReversed().map(({ x, y }) => spot(x, y + 0.05)),
      ],
    },
    { kind: 'park', name: 'Lantern Park', points: patch(0.3, 0.3, 0.1) },
    { kind: 'park', name: 'Mill Garden', points: patch(0.75, 0.82, 0.07) },
    ...streetsOf(city, language).map(
      ({ name, points }): WorldShape => ({ kind: 'road', name, points }),
    ),
  ];
}

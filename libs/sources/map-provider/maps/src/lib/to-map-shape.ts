import type { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import {
  GroundFeature,
  PlaceFeature,
  fromPosition,
} from '@marketplace/sources/map-provider/connection';

/** What we call what they draw. */
const KINDS = {
  boundary: 'district',
  water: 'water',
  green: 'park',
  highway: 'road',
} as const;

export function toFoundPlace({
  id,
  bbox,
  geometry,
  properties,
}: PlaceFeature): FoundPlace {
  return {
    id: `map-provider:${id}`,
    label: properties.label,
    coordinates: fromPosition(geometry.coordinates),
    ...(bbox && {
      bounds: { west: bbox[0], south: bbox[1], east: bbox[2], north: bbox[3] },
    }),
  };
}

export function toMapShape({ geometry, properties }: GroundFeature): MapShape {
  return {
    kind: KINDS[properties.class],
    name: properties.name,
    // Our areas close by themselves, so the first point doesn't come twice.
    points: (geometry.type === 'Polygon'
      ? geometry.coordinates[0].slice(0, -1)
      : geometry.coordinates
    ).map(fromPosition),
  };
}

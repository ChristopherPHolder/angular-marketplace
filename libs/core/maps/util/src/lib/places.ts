import { Bounds, Coordinates } from '@marketplace/toolkit/geometry';

/** Something to point at on a map. */
export interface MapPlace {
  readonly id: string;
  /** What it is, for people who can't see the map. */
  readonly label: string;
  readonly coordinates: Coordinates;
  /** A few letters on the marker itself, such as a price. */
  readonly text?: string;
}

export type MapShapeKind =
  | 'water'
  | 'park'
  | 'district'
  | 'road'
  | 'path'
  | 'route';

/** A piece of the ground: an area, or a line such as a road. */
export interface MapShape {
  readonly kind: MapShapeKind;
  readonly points: readonly Coordinates[];
  readonly name?: string;
}

/** Around a place, such as everything within 5 kilometers. */
export interface MapCircle {
  readonly center: Coordinates;
  /** In meters. */
  readonly radius: number;
}

/** An answer to "where is …?". */
export interface FoundPlace {
  readonly id: string;
  readonly label: string;
  readonly coordinates: Coordinates;
  /** For a city or a district, which is more than a point. */
  readonly bounds?: Bounds;
}

/** Lines stay open, areas are filled. */
export function isLine({ kind }: MapShape): boolean {
  return kind === 'road' || kind === 'path' || kind === 'route';
}

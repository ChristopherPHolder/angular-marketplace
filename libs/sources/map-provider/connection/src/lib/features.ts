import type { Position } from './formats';

/** A place, as GeoJSON writes it. */
export interface PlaceFeature {
  readonly type: 'Feature';
  readonly id: string;
  /** West, south, east, north. Only for what is more than a point. */
  readonly bbox?: readonly [number, number, number, number];
  readonly geometry: { readonly type: 'Point'; readonly coordinates: Position };
  readonly properties: { readonly label: string };
}

/** Something to draw. The line around an area ends where it starts. */
export interface GroundFeature {
  readonly type: 'Feature';
  readonly geometry:
    | {
        readonly type: 'Polygon';
        readonly coordinates: readonly [readonly Position[]];
      }
    | {
        readonly type: 'LineString';
        readonly coordinates: readonly Position[];
      };
  readonly properties: {
    readonly class: 'boundary' | 'water' | 'green' | 'highway';
    readonly name: string;
  };
}

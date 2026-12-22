import { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import { Bounds, Coordinates } from '@marketplace/toolkit/geometry';

export interface PlaceRequest {
  readonly market: string;
  readonly language: string;
  /** What somebody typed: a street, a postcode, a city. */
  readonly text: string;
  /** Better answers come from around here. */
  readonly near?: Coordinates;
}

/** Whoever knows where things are. */
export interface MapSource {
  /** The best answer first. Empty when there is none. */
  findPlaces(request: PlaceRequest): Promise<readonly FoundPlace[]>;
  /** The address closest to a point. */
  nameOf(request: {
    readonly market: string;
    readonly language: string;
    readonly coordinates: Coordinates;
  }): Promise<FoundPlace | undefined>;
  /** Water, parks and roads to draw. Fewer of them for a larger area. */
  shapesIn(request: {
    readonly market: string;
    readonly bounds: Bounds;
  }): Promise<readonly MapShape[]>;
}

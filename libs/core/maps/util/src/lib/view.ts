import { Bounds, Coordinates, boundsOf } from '@marketplace/toolkit/geometry';
import {
  Quantity,
  UnitSystem,
  convert,
  toReadable,
} from '@marketplace/toolkit/units';

/** What a map looks at. Every zoom level shows everything twice as large. */
export interface MapView {
  readonly center: Coordinates;
  readonly zoom: number;
}

/** In pixels. */
export interface Offset {
  readonly x: number;
  readonly y: number;
}

export interface MapSize {
  readonly width: number;
  readonly height: number;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 19;

/** The whole earth at zoom 0, as every web map draws it. */
const EARTH = 256;
/** Further to the poles, the projection never ends. */
const LAST_LATITUDE = 85.05;
const METERS_PER_PIXEL = 156_543;

/** How far a place is from the center of the map, in pixels. */
export function offsetOf(place: Coordinates, view: MapView): Offset {
  const world = EARTH * 2 ** view.zoom;
  const { x, y } = project(place);
  const center = project(view.center);
  // Whichever way around the earth is shorter.
  const across = x - center.x;
  return {
    x: (across - Math.round(across)) * world,
    y: (y - center.y) * world,
  };
}

/** The place that many pixels from the center. */
export function placeAt({ x, y }: Offset, view: MapView): Coordinates {
  const world = EARTH * 2 ** view.zoom;
  const center = project(view.center);
  return unproject({ x: center.x + x / world, y: center.y + y / world });
}

/** Closer or further away, with one point staying where it is. */
export function zoomBy(
  view: MapView,
  levels: number,
  around: Offset = { x: 0, y: 0 },
): MapView {
  const zoom = clamp(view.zoom + levels, MIN_ZOOM, MAX_ZOOM);
  const factor = 1 - 2 ** (view.zoom - zoom);
  const center = { x: around.x * factor, y: around.y * factor };
  return { center: placeAt(center, view), zoom };
}

/** Shows all places with some room around, but no closer than a street. */
export function viewOf(
  places: readonly Coordinates[],
  { width, height }: MapSize,
  { room = 48, closest = 15 } = {},
): MapView | undefined {
  const bounds = boundsOf(places);
  if (!bounds) return undefined;
  const { x: left, y: top } = project(corner(bounds, 'north', 'west'));
  const { x: right, y: bottom } = project(corner(bounds, 'south', 'east'));
  const across = right < left ? right + 1 - left : right - left;
  const down = bottom - top;
  const fit = Math.min(
    levelsFor(width - 2 * room, across),
    levelsFor(height - 2 * room, down),
  );
  return {
    center: unproject({ x: left + across / 2, y: top + down / 2 }),
    zoom: clamp(Math.floor(fit * 4) / 4, MIN_ZOOM, closest),
  };
}

/** What can be seen, to search there. */
export function boundsOfView(
  view: MapView,
  { width, height }: MapSize,
): Bounds {
  const { latitude: north, longitude: west } = placeAt(
    { x: -width / 2, y: -height / 2 },
    view,
  );
  const { latitude: south, longitude: east } = placeAt(
    { x: width / 2, y: height / 2 },
    view,
  );
  const isWholeEarth = width >= EARTH * 2 ** view.zoom;
  return isWholeEarth
    ? { north, south, west: -180, east: 180 }
    : { north, south, west, east };
}

/** For circles and the scale. The same distance is longer near the poles. */
export function pixelsPerMeter({ center, zoom }: MapView): number {
  const shrink = Math.cos((center.latitude * Math.PI) / 180);
  return 2 ** zoom / (METERS_PER_PIXEL * shrink);
}

/** A round distance of at most that many pixels, for the scale. */
export function scaleOf(
  view: MapView,
  longest: number,
  system: UnitSystem = 'metric',
): Quantity {
  const meters = longest / pixelsPerMeter(view);
  const { value: most, unit } = toReadable(
    system === 'metric'
      ? { value: meters, unit: 'm' }
      : convert({ value: meters, unit: 'm' }, 'ft'),
    system,
  );
  const power = 10 ** Math.floor(Math.log10(most));
  const step = [5, 2, 1].find((one) => one * power <= most) ?? 1;
  return { value: step * power, unit };
}

/** Both from 0 to 1. */
function project({ latitude, longitude }: Coordinates): Offset {
  const angle =
    (clamp(latitude, -LAST_LATITUDE, LAST_LATITUDE) * Math.PI) / 180;
  return {
    x: (longitude + 180) / 360,
    y: 0.5 - Math.asinh(Math.tan(angle)) / (2 * Math.PI),
  };
}

function unproject({ x, y }: Offset): Coordinates {
  const angle = Math.atan(Math.sinh((0.5 - y) * 2 * Math.PI));
  return {
    latitude: clamp((angle * 180) / Math.PI, -LAST_LATITUDE, LAST_LATITUDE),
    longitude: (x - Math.floor(x)) * 360 - 180,
  };
}

function corner(
  bounds: Bounds,
  latitude: 'north' | 'south',
  longitude: 'west' | 'east',
): Coordinates {
  return { latitude: bounds[latitude], longitude: bounds[longitude] };
}

function levelsFor(pixels: number, share: number): number {
  return Math.log2(Math.max(pixels, 1) / (share * EARTH));
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

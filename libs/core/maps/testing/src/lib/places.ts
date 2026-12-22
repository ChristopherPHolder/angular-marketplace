import { FoundPlace, MapPlace } from '@marketplace/core/maps/util';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { TOWN } from './town';

export function createPlace(changes: Partial<MapPlace> = {}): MapPlace {
  return { id: '1', label: 'Harbour loft', coordinates: TOWN, ...changes };
}

/** Spread around the center like seeds on a sunflower, the same every time. */
export function createPlaces(
  count: number,
  { center = TOWN, radius = 0.02 } = {},
): MapPlace[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = index * 2.4;
    const distance = radius * Math.sqrt(index / Math.max(count - 1, 1));
    return createPlace({
      id: `${index + 1}`,
      label: `Place ${index + 1}`,
      coordinates: {
        latitude: center.latitude + distance * Math.sin(angle),
        longitude: center.longitude + distance * Math.cos(angle),
      },
    });
  });
}

/**
 * Answers like a geocoder that knows only these places:
 * `api.onGet('maps/places', answerPlaces([place]))`.
 */
export function answerPlaces(places: readonly FoundPlace[]) {
  return ({ params }: { params: Readonly<Record<string, unknown>> }) => {
    const text = `${params['text']}`.toLowerCase();
    return places.filter(({ label }) => label.toLowerCase().includes(text));
  };
}

export function createFoundPlace(
  label: string,
  coordinates: Coordinates = TOWN,
): FoundPlace {
  return { id: label, label, coordinates };
}

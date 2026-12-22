import { PlaceGroup, groupFinder } from '@marketplace/toolkit/hall-plan';
import { PlaceOnPlan, PlaceState, outlineOf } from '../places/places';

/** Places in one color, such as all that cost the same. */
export interface PlaceColor extends PlaceGroup {
  /** Any CSS color, such as `var(--color-chart-2)`. */
  readonly color: string;
}

/** What places look like. Everything is optional: without it, all of them are open. */
export interface HallPaint {
  readonly colors?: readonly PlaceColor[];
  readonly states?: ReadonlyMap<string, PlaceState>;
  /** Pushed into the background, such as all that cost too much. */
  readonly dimmed?: (placeId: string) => boolean;
}

/** All places of a part that look the same, as one shape. */
export interface PaintedPlaces {
  readonly key: string;
  readonly state: PlaceState;
  readonly color: string | undefined;
  readonly isDimmed: boolean;
  readonly isMarked: boolean;
  readonly path: string;
}

export function paintPlaces(
  places: readonly PlaceOnPlan[],
  { colors = [], states, dimmed }: HallPaint,
): readonly PaintedPlaces[] {
  const colorOf = groupFinder(colors);
  const looks = new Map<
    string,
    Omit<PaintedPlaces, 'path'> & { readonly places: PlaceOnPlan[] }
  >();
  for (const place of places) {
    const state =
      place.mark === 'blocked' ? 'taken' : (states?.get(place.id) ?? 'open');
    const color = colorOf(place.id)?.color;
    const isDimmed = dimmed?.(place.id) ?? false;
    const isMarked = place.mark === 'limited-view' && state === 'open';
    const key = `${state} ${isDimmed} ${isMarked} ${color}`;
    const look = looks.get(key);
    if (look) look.places.push(place);
    else
      looks.set(key, {
        key,
        state,
        color,
        isDimmed,
        isMarked,
        places: [place],
      });
  }
  return [...looks.values()].map(({ places: same, ...look }) => ({
    ...look,
    path: outlineOf(same, look.state === 'taken' ? 0.13 : undefined),
  }));
}

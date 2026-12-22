import { Service, inject, resource } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import { Bounds, Coordinates } from '@marketplace/toolkit/geometry';

/** Shorter than this, everything matches. */
const SHORTEST_TEXT = 3;
/** About a kilometer. Whoever answers doesn't have to know the house. */
const NEARBY_DECIMALS = 2;

/** Finds places, and what the ground around them looks like. */
@Service()
export class Maps {
  private readonly api = inject(ApiClient);

  /** Asks again whenever the text changes. Call it where you can inject. */
  places(
    text: () => string,
    near: () => Coordinates | undefined = () => undefined,
  ) {
    return resource({
      id: 'core-maps-places',
      params: () => {
        const wanted = text().trim();
        return wanted.length < SHORTEST_TEXT
          ? undefined
          : { text: wanted, near: near() };
      },
      loader: ({ params }) => this.find(params.text, params.near),
    });
  }

  find(text: string, near?: Coordinates): Promise<readonly FoundPlace[]> {
    return this.api.get<readonly FoundPlace[]>('maps/places', {
      text,
      near: near && toText(near, NEARBY_DECIMALS),
    });
  }

  /** The address closest to a point, such as where somebody put a marker. */
  nameOf(coordinates: Coordinates): Promise<FoundPlace | null> {
    return this.api.get<FoundPlace | null>('maps/name', {
      at: toText(coordinates, 5),
    });
  }

  /** The ground for a map. Without it the map still shows its markers. */
  shapes(bounds: () => Bounds | undefined) {
    return resource({
      id: 'core-maps-shapes',
      params: bounds,
      loader: ({ params: { north, east, south, west } }) =>
        this.api.get<readonly MapShape[]>('maps/shapes', {
          bounds: [south, west, north, east]
            .map((edge) => edge.toFixed(NEARBY_DECIMALS))
            .join(),
        }),
    });
  }
}

function toText({ latitude, longitude }: Coordinates, decimals: number) {
  return `${latitude.toFixed(decimals)},${longitude.toFixed(decimals)}`;
}

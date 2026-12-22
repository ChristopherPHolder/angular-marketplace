import { MapPlace } from '@marketplace/core/maps/util';

/** A place on the map, and what to say about it beside the map. */
export interface LocationPickerPoint extends MapPlace {
  readonly note: string;
}

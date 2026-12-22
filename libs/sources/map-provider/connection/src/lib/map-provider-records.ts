import type { SavedPlace, SavedPlaceInput } from './places';

/** What can be asked for, by its name in their addresses. */
export interface MapProviderRecords {
  readonly places: SavedPlace;
}
export type MapProviderResource = keyof MapProviderRecords;

/** What can be made and changed. */
export interface MapProviderInputs {
  readonly places: SavedPlaceInput;
}

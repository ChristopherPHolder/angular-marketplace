import { inject } from '@angular/core';
import {
  ActionHandler,
  ActionParams,
  ActionState,
} from '@marketplace/core/actions/util';
import { SavedStore } from './saved-store';

/** Answers `saved.toggle` for a `listingId` or a `sellerId`. */
export const savedToggle: ActionHandler = ({ listingId, sellerId, turnOn }) => {
  const store = inject(SavedStore);
  if (turnOn && isSavedIn(store, { listingId, sellerId })) return;
  if (sellerId) store.toggleSeller(sellerId);
  else store.toggle(listingId);
};

/** Fills the hearts of what somebody saved. */
export const savedToggleState: ActionState = () => {
  const store = inject(SavedStore);
  return (params) => isSavedIn(store, params);
};

const isSavedIn = (store: SavedStore, { listingId, sellerId }: ActionParams) =>
  sellerId ? store.sellerIds().includes(sellerId) : store.isSaved(listingId);

import { inject } from '@angular/core';
import { ActionHandler, ActionState } from '@marketplace/core/actions/util';
import { SavedStore } from './saved-store';

/** Answers `saved.toggle` for a `listingId` or a `sellerId`. */
export const savedToggle: ActionHandler = ({ listingId, sellerId }) => {
  const store = inject(SavedStore);
  if (sellerId) store.toggleSeller(sellerId);
  else store.toggle(listingId);
};

/** Fills the hearts of what somebody saved. */
export const savedToggleState: ActionState = () => {
  const store = inject(SavedStore);
  return ({ listingId, sellerId }) =>
    sellerId ? store.sellerIds().includes(sellerId) : store.isSaved(listingId);
};

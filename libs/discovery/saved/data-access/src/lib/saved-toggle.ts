import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { SavedStore } from './saved-store';

/** Answers `saved.toggle` for a `listingId` or a `sellerId`. */
export const savedToggle: ActionHandler = ({ listingId, sellerId }) => {
  const store = inject(SavedStore);
  if (sellerId) store.toggleSeller(sellerId);
  else store.toggle(listingId);
};

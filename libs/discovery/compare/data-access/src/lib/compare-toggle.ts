import { inject } from '@angular/core';
import { ActionHandler, ActionState } from '@marketplace/core/actions/util';
import { CompareStore } from './compare-store';

/** Answers `compare.toggle` for a `listingId`. */
export const compareToggle: ActionHandler = ({ listingId }) => {
  const store = inject(CompareStore);
  if (store.ids().includes(listingId)) store.remove(listingId);
  else store.add(listingId);
};

export const compareToggleState: ActionState = () => {
  const store = inject(CompareStore);
  return ({ listingId }) => store.ids().includes(listingId);
};

import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { CompareStore } from './compare-store';

/** Answers `compare.add` for a `listingId`. */
export const compareAdd: ActionHandler = ({ listingId }) => {
  inject(CompareStore).add(listingId);
};

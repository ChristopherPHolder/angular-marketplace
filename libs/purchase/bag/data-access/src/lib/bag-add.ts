import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { BagStore } from './bag-store';

/** Answers `bag.add`: puts `listingId` in the bag, `quantity` times. */
export const bagAdd: ActionHandler = ({ listingId, quantity }) => {
  inject(BagStore).add(listingId, Number(quantity ?? 1));
};

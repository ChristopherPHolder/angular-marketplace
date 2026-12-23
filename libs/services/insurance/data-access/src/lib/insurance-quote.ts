import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { Navigation } from '@marketplace/core/navigation/data-access';

/** Answers `insurance.quote` for a `listingId`: what it costs to insure it. */
export const insuranceQuote: ActionHandler = async ({ listingId }) => {
  await inject(Navigation).open(
    listingId
      ? `services/insurance?listing=${encodeURIComponent(listingId)}`
      : 'services/insurance',
  );
};

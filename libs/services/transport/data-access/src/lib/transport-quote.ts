import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { Navigation } from '@marketplace/core/navigation/data-access';

/** Answers `transport.quote`: what it costs to bring this `listingId` to somebody. */
export const transportQuote: ActionHandler = async ({ listingId }) => {
  await inject(Navigation).open(
    listingId
      ? `services/transport?listing=${encodeURIComponent(listingId)}`
      : 'services/transport',
  );
};

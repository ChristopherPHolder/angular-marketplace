import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { Navigation } from '@marketplace/core/navigation/data-access';

/**
 * Answers `valuation.start`: what something is worth. It is about a `listingId`,
 * or about what `words` call it while there is no listing yet.
 */
export const valuationStart: ActionHandler = async ({ listingId, words }) => {
  const about = new URLSearchParams({
    ...(listingId && { listing: listingId }),
    ...(words && !listingId && { words }),
  }).toString();
  await inject(Navigation).open(
    about ? `services/valuation?${about}` : 'services/valuation',
  );
};

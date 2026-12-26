import { opensPage } from '@marketplace/core/actions/data-access';

/** Answers `requisition.start`. */
export const requisitionStart = opensPage(
  'business/requisitions/ask-to-buy-something',
);

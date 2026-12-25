import { opensPage } from '@marketplace/core/actions/data-access';

/** Answers `consignment.start`. */
export const consignmentStart = opensPage(
  'saleroom/consignments/take-in-a-consignment',
);

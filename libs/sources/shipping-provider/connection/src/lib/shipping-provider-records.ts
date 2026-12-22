import type { Consignment, ConsignmentInput } from './consignments';
import type { Rate, RateInput } from './rates';

/** What can be asked for, by its name in their addresses. */
export interface ShippingProviderRecords {
  readonly consignments: Consignment;
  readonly rates: Rate;
}
export type ShippingProviderResource = keyof ShippingProviderRecords;

/** What can be made and changed. */
export interface ShippingProviderInputs {
  readonly consignments: ConsignmentInput;
  readonly rates: RateInput;
}

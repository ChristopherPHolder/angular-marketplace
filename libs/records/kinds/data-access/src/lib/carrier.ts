import {
  CarrierLoader,
  CarrierRepository,
} from '@marketplace/entities/carrier/data-access';
import {
  CARRIER_STATUSES,
  Carrier,
  carrierTitle,
} from '@marketplace/entities/carrier/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load carriers, and what is worth knowing about each. */
export const carrierData = recordData<Carrier>({
  loader: CarrierLoader,
  repository: CarrierRepository,
  label: 'Carrier',
  failed: 'We couldn’t load the carriers',
  titleOf: carrierTitle,
  sort: 'name',
  statuses: CARRIER_STATUSES,
  choices: { status: CARRIER_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'onTime', label: 'On time', kind: 'percentage' },
    {
      name: 'maxWeight',
      label: 'Heaviest parcel',
      kind: 'number',
      measure: 'kilogram',
    },
  ],
});

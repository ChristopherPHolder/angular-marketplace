import {
  AddressCard,
  AddressHighlight,
  AddressInspector,
  AddressLabel,
  AddressWays,
} from '@marketplace/entities/address/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws addresses. */
export const addressViews: RecordViews = {
  input: 'address',
  inputs: 'addresses',
  ways: AddressWays,
  row: AddressCard,
  card: AddressCard,
  inspector: AddressInspector,
  looks: [AddressLabel, AddressHighlight, AddressCard],
};

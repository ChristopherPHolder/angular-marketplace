import {
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import {
  ADDRESS_USE_OPTIONS,
  Address,
  addressTitle,
} from '@marketplace/entities/address/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load addresses, and what is worth knowing about each. */
export const addressData = recordData<Address>({
  loader: AddressLoader,
  repository: AddressRepository,
  label: 'Address',
  failed: 'We couldn’t load the addresses',
  titleOf: addressTitle,
  sort: 'label',
  choices: { use: ADDRESS_USE_OPTIONS },
  columns: [
    { name: 'use', label: 'Used for', kind: 'choice' },
    { name: 'preferred', label: 'Preferred', kind: 'flag' },
    { name: 'label', label: 'Name of this address', kind: 'text' },
  ],
});

import { KindViews } from '@marketplace/core/kinds/util';
import { Address, ADDRESS_KIND } from '@marketplace/entities/address/model';
import { AddressHighlight } from './address-highlight/address-highlight';

/** What only addresses have, for the views and pages that all kinds share. */
export const ADDRESS_VIEWS: KindViews<Address> = {
  kind: ADDRESS_KIND,
  highlight: AddressHighlight,
};

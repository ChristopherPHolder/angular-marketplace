import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ADDRESS_USE_OPTIONS,
  Address,
  addressOption,
} from '@marketplace/entities/address/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { AddressTitlePipe } from '../address-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-address-row',
  imports: [AddressTitlePipe, Badge, CardLink, Icon, MarketLink, TextPipe],
  templateUrl: './address-row.html',
  styleUrl: './address-row.scss',
})
export class AddressRow {
  readonly address = input.required<Address>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly useOption = computed(() =>
    addressOption(ADDRESS_USE_OPTIONS, this.address().use),
  );
}

import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  ADDRESS_USE_OPTIONS,
  Address,
  addressOption,
} from '@marketplace/entities/address/model';

import { AddressHighlight } from '../address-highlight/address-highlight';
import { AddressTitlePipe } from '../address-title-pipe';

/** The top of a page about one address. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-address-header',
  imports: [AddressHighlight, AddressTitlePipe, Badge, Icon, TextPipe],
  templateUrl: './address-header.html',
  styleUrl: './address-header.scss',
})
export class AddressHeader {
  readonly address = input.required<Address>();

  protected readonly useOption = computed(() =>
    addressOption(ADDRESS_USE_OPTIONS, this.address().use),
  );
}

import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Address, addressTitle } from '@marketplace/entities/address/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-address-label',
  imports: [Icon, MarketLink],
  templateUrl: './address-label.html',
  styleUrl: './address-label.scss',
})
export class AddressLabel {
  readonly address = input.required<Address>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => addressTitle(this.address()));
}

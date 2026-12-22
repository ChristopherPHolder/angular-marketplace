import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Address } from '@marketplace/entities/address/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { AddressTitlePipe } from '../address-title-pipe';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-address-label',
  imports: [AddressTitlePipe, Icon, MarketLink],
  templateUrl: './address-label.html',
  styleUrl: './address-label.scss',
})
export class AddressLabel {
  readonly address = input.required<Address>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

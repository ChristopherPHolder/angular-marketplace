import { Component, computed, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Address, addressTitle } from '@marketplace/entities/address/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { AddressHighlight } from '../address-highlight/address-highlight';

/** Address for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-address-card',
  imports: [AddressHighlight, Card, CardLink, Icon, MarketLink],
  templateUrl: './address-card.html',
  styleUrl: './address-card.scss',
})
export class AddressCard {
  readonly address = input.required<Address>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => addressTitle(this.address()));
}

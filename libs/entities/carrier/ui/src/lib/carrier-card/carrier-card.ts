import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Carrier } from '@marketplace/entities/carrier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CarrierHighlight } from '../carrier-highlight/carrier-highlight';
import { CarrierLabel } from '../carrier-label/carrier-label';
import { CarrierTitlePipe } from '../carrier-title-pipe';

/** Carrier for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-carrier-card',
  imports: [
    Card,
    CardLink,
    CarrierHighlight,
    CarrierLabel,
    CarrierTitlePipe,
    Icon,
    MarketLink,
  ],
  templateUrl: './carrier-card.html',
  styleUrl: './carrier-card.scss',
})
export class CarrierCard {
  readonly carrier = input.required<Carrier>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

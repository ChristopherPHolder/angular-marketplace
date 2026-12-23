import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-delivery-area-tile',
  imports: [CardLink, DeliveryAreaTitlePipe, Icon, MarketLink, MoneyPipe],
  templateUrl: './delivery-area-tile.html',
  styleUrl: './delivery-area-tile.scss',
})
export class DeliveryAreaTile {
  readonly deliveryArea = input.required<DeliveryArea>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

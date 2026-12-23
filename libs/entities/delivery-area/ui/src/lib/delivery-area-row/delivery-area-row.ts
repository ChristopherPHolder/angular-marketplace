import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DeliveryAreaLabel } from '../delivery-area-label/delivery-area-label';
import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-delivery-area-row',
  imports: [
    CardLink,
    DeliveryAreaLabel,
    DeliveryAreaTitlePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './delivery-area-row.html',
  styleUrl: './delivery-area-row.scss',
})
export class DeliveryAreaRow {
  readonly deliveryArea = input.required<DeliveryArea>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

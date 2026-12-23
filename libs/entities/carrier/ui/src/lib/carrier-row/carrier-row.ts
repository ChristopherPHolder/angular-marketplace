import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Carrier } from '@marketplace/entities/carrier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CarrierLabel } from '../carrier-label/carrier-label';
import { CarrierTitlePipe } from '../carrier-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-carrier-row',
  imports: [
    Badge,
    CardLink,
    CarrierLabel,
    CarrierTitlePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './carrier-row.html',
  styleUrl: './carrier-row.scss',
})
export class CarrierRow {
  readonly carrier = input.required<Carrier>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotLabel } from '../lot-label/lot-label';
import { LotTitlePipe } from '../lot-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-lot-row',
  imports: [
    CardLink,
    DatePipe,
    Image,
    LotLabel,
    LotTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './lot-row.html',
  styleUrl: './lot-row.scss',
})
export class LotRow {
  readonly lot = input.required<Lot>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreLabel } from '../store-label/store-label';
import { StoreTitlePipe } from '../store-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-store-row',
  imports: [
    CardLink,
    Image,
    MarketLink,
    NumberPipe,
    StoreLabel,
    StoreTitlePipe,
    TextPipe,
  ],
  templateUrl: './store-row.html',
  styleUrl: './store-row.scss',
})
export class StoreRow {
  readonly store = input.required<Store>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

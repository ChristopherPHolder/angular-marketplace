import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotHighlight } from '../lot-highlight/lot-highlight';
import { LotLabel } from '../lot-label/lot-label';
import { LotTitlePipe } from '../lot-title-pipe';

/** Lot for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-lot-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    LotHighlight,
    LotLabel,
    LotTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './lot-card.html',
  styleUrl: './lot-card.scss',
})
export class LotCard {
  readonly lot = input.required<Lot>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

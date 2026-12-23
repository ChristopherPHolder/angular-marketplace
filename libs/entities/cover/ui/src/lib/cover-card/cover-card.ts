import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Cover } from '@marketplace/entities/cover/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CoverHighlight } from '../cover-highlight/cover-highlight';
import { CoverLabel } from '../cover-label/cover-label';
import { CoverTitlePipe } from '../cover-title-pipe';

/** Cover for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-cover-card',
  imports: [
    Card,
    CardLink,
    CoverHighlight,
    CoverLabel,
    CoverTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './cover-card.html',
  styleUrl: './cover-card.scss',
})
export class CoverCard {
  readonly cover = input.required<Cover>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

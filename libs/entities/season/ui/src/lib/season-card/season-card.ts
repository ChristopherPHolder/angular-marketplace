import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Season } from '@marketplace/entities/season/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SeasonHighlight } from '../season-highlight/season-highlight';
import { SeasonLabel } from '../season-label/season-label';
import { SeasonTitlePipe } from '../season-title-pipe';

/** Season ticket for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-season-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SeasonHighlight,
    SeasonLabel,
    SeasonTitlePipe,
    TextPipe,
  ],
  templateUrl: './season-card.html',
  styleUrl: './season-card.scss',
})
export class SeasonCard {
  readonly season = input.required<Season>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

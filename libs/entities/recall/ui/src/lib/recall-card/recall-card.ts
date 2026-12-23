import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Recall } from '@marketplace/entities/recall/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RecallHighlight } from '../recall-highlight/recall-highlight';
import { RecallLabel } from '../recall-label/recall-label';
import { RecallTitlePipe } from '../recall-title-pipe';

/** Recall for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-recall-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RecallHighlight,
    RecallLabel,
    RecallTitlePipe,
    TextPipe,
  ],
  templateUrl: './recall-card.html',
  styleUrl: './recall-card.scss',
})
export class RecallCard {
  readonly recall = input.required<Recall>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

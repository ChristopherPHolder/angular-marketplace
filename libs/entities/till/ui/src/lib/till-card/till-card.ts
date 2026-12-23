import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Till } from '@marketplace/entities/till/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TillHighlight } from '../till-highlight/till-highlight';
import { TillLabel } from '../till-label/till-label';
import { TillTitlePipe } from '../till-title-pipe';

/** Till for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-till-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    TillHighlight,
    TillLabel,
    TillTitlePipe,
  ],
  templateUrl: './till-card.html',
  styleUrl: './till-card.scss',
})
export class TillCard {
  readonly till = input.required<Till>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StockMovement } from '@marketplace/entities/stock-movement/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockMovementHighlight } from '../stock-movement-highlight/stock-movement-highlight';
import { StockMovementLabel } from '../stock-movement-label/stock-movement-label';
import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** Stock movement for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-stock-movement-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    StockMovementHighlight,
    StockMovementLabel,
    StockMovementTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-movement-card.html',
  styleUrl: './stock-movement-card.scss',
})
export class StockMovementCard {
  readonly stockMovement = input.required<StockMovement>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

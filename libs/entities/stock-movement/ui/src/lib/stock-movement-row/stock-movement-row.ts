import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
  stockMovementOption,
} from '@marketplace/entities/stock-movement/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockMovementLabel } from '../stock-movement-label/stock-movement-label';
import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-stock-movement-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    StockMovementLabel,
    StockMovementTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-movement-row.html',
  styleUrl: './stock-movement-row.scss',
})
export class StockMovementRow {
  readonly stockMovement = input.required<StockMovement>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    stockMovementOption(STOCK_MOVEMENT_KIND_OPTIONS, this.stockMovement().kind),
  );
}

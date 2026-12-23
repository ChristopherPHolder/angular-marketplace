import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
  stockMovementOption,
} from '@marketplace/entities/stock-movement/model';

/** Where it stands, in a word and a color: planned, done, cancelled. */
@Component({
  selector: 'entity-stock-movement-label',
  imports: [Badge, TextPipe],
  templateUrl: './stock-movement-label.html',
  styleUrl: './stock-movement-label.scss',
})
export class StockMovementLabel {
  readonly stockMovement = input.required<StockMovement>();

  protected readonly status = computed(() =>
    stockMovementOption(STOCK_MOVEMENT_STATUSES, this.stockMovement().status),
  );
}

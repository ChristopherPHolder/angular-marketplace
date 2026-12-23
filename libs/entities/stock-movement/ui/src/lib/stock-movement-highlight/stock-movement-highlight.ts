import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  StockMovement,
  stockChangeOf,
} from '@marketplace/entities/stock-movement/model';

/** What people look for in a stock movement. Every larger view has it in it. */
@Component({
  selector: 'entity-stock-movement-highlight',
  imports: [Icon, NumberPipe],
  templateUrl: './stock-movement-highlight.html',
  styleUrl: './stock-movement-highlight.scss',
})
export class StockMovementHighlight {
  readonly stockMovement = input.required<StockMovement>();

  protected readonly change = computed(() =>
    stockChangeOf(this.stockMovement()),
  );
}

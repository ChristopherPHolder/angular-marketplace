import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { StockMovement } from '@marketplace/entities/stock-movement/model';
import { StockMovementTitlePipe } from '@marketplace/entities/stock-movement/ui';

/** Tells one of the stock movements from the others. */
@Component({
  selector: 'quality-batches-page-item',
  imports: [Icon, MarketLink, StockMovementTitlePipe],
  template: `<span class="mark"><ds-icon name="truck" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'quality/batch-tracing/batch-record/' + stockMovement().id
        "
        >{{ stockMovement() | stockMovementTitle }}</a
      >
      <small>
        <span>{{ stockMovement().byName }}</span>
        @if (stockMovement().fromPlaceId) {
          <span>{{ stockMovement().fromPlaceName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class BatchesPageItem {
  readonly stockMovement = input.required<StockMovement>();
}

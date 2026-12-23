import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RateCardCard } from '@marketplace/entities/rate-card/ui';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import {
  IslandSurchargesOptions,
  readIslandSurchargesOptions,
} from '../island-surcharges-options';

/** Rates that cost more for far places. */
@Component({
  selector: 'shipping-desk-island-surcharges-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RateCardCard,
    TextPipe,
  ],
  templateUrl: './island-surcharges-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((rateCards.hasValue() && !rateCards.value().items.length))`,
  },
})
export class IslandSurchargesWidget {
  private readonly widget = injectWidget<IslandSurchargesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ZonesStore);
  protected readonly options = readIslandSurchargesOptions(this.widget.options);
  protected readonly rateCards = this.store.rateCards(() => ({
    sort: '-base',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

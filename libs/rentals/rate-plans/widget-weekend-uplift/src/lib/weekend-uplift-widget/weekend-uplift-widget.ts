import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RateCardRow } from '@marketplace/entities/rate-card/ui';
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import {
  WeekendUpliftOptions,
  readWeekendUpliftOptions,
} from '../weekend-uplift-options';

/** The rate cards that weekend prices are worked out from. */
@Component({
  selector: 'rentals-weekend-uplift-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RateCardRow,
    TextPipe,
  ],
  templateUrl: './weekend-uplift-widget.html',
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
export class WeekendUpliftWidget {
  private readonly widget = injectWidget<WeekendUpliftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RatePlansStore);
  protected readonly options = readWeekendUpliftOptions(this.widget.options);
  protected readonly rateCards = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}

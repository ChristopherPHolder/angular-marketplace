import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RATE_CARD_ZONE_OPTIONS } from '@marketplace/entities/rate-card/model';
import {
  RateCardLabel,
  RateCardTitlePipe,
} from '@marketplace/entities/rate-card/ui';
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { RateGapsOptions, readRateGapsOptions } from '../rate-gaps-options';

/** Draft rate cards that leave gaps until they are released. */
@Component({
  selector: 'rentals-rate-gaps-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    RateCardLabel,
    RateCardTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rate-gaps-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((rateCards.hasValue() && !rateCards.value().items.length))`,
  },
})
export class RateGapsWidget {
  private readonly widget = injectWidget<RateGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RatePlansStore);
  protected readonly options = readRateGapsOptions(this.widget.options);
  protected readonly rateCards = this.store.list(() => ({
    sort: 'validFrom',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly zoneOptions = RATE_CARD_ZONE_OPTIONS;
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ReviewLabel, ReviewTitlePipe } from '@marketplace/entities/review/ui';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import {
  LowRatingsOptions,
  readLowRatingsOptions,
} from '../low-ratings-options';

/** The weakest ratings first. */
@Component({
  selector: 'field-service-low-ratings-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    ReviewLabel,
    ReviewTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './low-ratings-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class LowRatingsWidget {
  private readonly widget = injectWidget<LowRatingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomerRatingsStore);
  protected readonly options = readLowRatingsOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    sort: 'rating',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}

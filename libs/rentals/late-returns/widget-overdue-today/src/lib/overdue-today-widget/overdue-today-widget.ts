import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RentalLabel, RentalTitlePipe } from '@marketplace/entities/rental/ui';
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';
import {
  OverdueTodayOptions,
  readOverdueTodayOptions,
} from '../overdue-today-options';

/** Who has not brought things back. */
@Component({
  selector: 'rentals-overdue-today-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    RentalLabel,
    RentalTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './overdue-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rentals.hasValue() && !rentals.value().items.length))`,
  },
})
export class OverdueTodayWidget {
  private readonly widget = injectWidget<OverdueTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LateReturnsStore);
  protected readonly options = readOverdueTodayOptions(this.widget.options);
  protected readonly rentals = this.store.list(() => ({
    sort: 'until',
    filters: { status: 'late' },
    pageSize: this.options.count,
  }));
}

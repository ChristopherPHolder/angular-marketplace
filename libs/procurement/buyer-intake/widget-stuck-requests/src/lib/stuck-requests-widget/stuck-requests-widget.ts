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
import {
  RequisitionLabel,
  RequisitionTitlePipe,
} from '@marketplace/entities/requisition/ui';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import {
  StuckRequestsOptions,
  readStuckRequestsOptions,
} from '../stuck-requests-options';

/** Requests waiting the longest for an answer. */
@Component({
  selector: 'procurement-stuck-requests-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    RequisitionLabel,
    RequisitionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stuck-requests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((requisitions.hasValue() && !requisitions.value().items.length))`,
  },
})
export class StuckRequestsWidget {
  private readonly widget = injectWidget<StuckRequestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BuyerIntakeStore);
  protected readonly options = readStuckRequestsOptions(this.widget.options);
  protected readonly requisitions = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}

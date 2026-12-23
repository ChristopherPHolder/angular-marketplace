import { Component, inject } from '@angular/core';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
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
import { PAYOUT_SPEED_OPTIONS } from '@marketplace/entities/payout/model';
import { PayoutLabel, PayoutTitlePipe } from '@marketplace/entities/payout/ui';
import {
  FailedTransfersOptions,
  readFailedTransfersOptions,
} from '../failed-transfers-options';

/** Payouts the bank sent back. */
@Component({
  selector: 'commissions-failed-transfers-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PayoutLabel,
    PayoutTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './failed-transfers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !payouts.value().items.length))`,
  },
})
export class FailedTransfersWidget {
  private readonly widget = injectWidget<FailedTransfersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PayoutRunsStore);
  protected readonly options = readFailedTransfersOptions(this.widget.options);
  protected readonly payouts = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'failed' },
    pageSize: this.options.count,
  }));
  protected readonly speedOptions = PAYOUT_SPEED_OPTIONS;
}

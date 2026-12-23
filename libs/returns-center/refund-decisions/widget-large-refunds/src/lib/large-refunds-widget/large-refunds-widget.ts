import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PAYMENT_PURPOSE_OPTIONS } from '@marketplace/entities/payment/model';
import {
  PaymentLabel,
  PaymentTitlePipe,
} from '@marketplace/entities/payment/ui';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';
import {
  LargeRefundsOptions,
  readLargeRefundsOptions,
} from '../large-refunds-options';

/** The biggest amounts paid back. */
@Component({
  selector: 'returns-center-large-refunds-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    PaymentLabel,
    PaymentTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './large-refunds-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class LargeRefundsWidget {
  private readonly widget = injectWidget<LargeRefundsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RefundDecisionsStore);
  protected readonly options = readLargeRefundsOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({
    sort: '-amount',
    filters: { status: 'partly-refunded' },
    pageSize: this.options.count,
  }));
  protected readonly purposeOptions = PAYMENT_PURPOSE_OPTIONS;
}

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
import { PAYMENT_PURPOSE_OPTIONS } from '@marketplace/entities/payment/model';
import {
  PaymentLabel,
  PaymentTitlePipe,
} from '@marketplace/entities/payment/ui';
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import {
  AwaitingTwoSignaturesOptions,
  readAwaitingTwoSignaturesOptions,
} from '../awaiting-two-signatures-options';

/** Payments that wait for approval. */
@Component({
  selector: 'treasury-awaiting-two-signatures-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PaymentLabel,
    PaymentTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './awaiting-two-signatures-widget.html',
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
export class AwaitingTwoSignaturesWidget {
  private readonly widget = injectWidget<AwaitingTwoSignaturesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PaymentApprovalsStore);
  protected readonly options = readAwaitingTwoSignaturesOptions(
    this.widget.options,
  );
  protected readonly payments = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
  protected readonly purposeOptions = PAYMENT_PURPOSE_OPTIONS;
}

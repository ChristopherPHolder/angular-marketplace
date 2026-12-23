import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import {
  HeldPaymentsOptions,
  readHeldPaymentsOptions,
} from '../held-payments-options';

/** Payments with the highest risk. */
@Component({
  selector: 'treasury-held-payments-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PaymentRow,
    TextPipe,
  ],
  templateUrl: './held-payments-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class HeldPaymentsWidget {
  private readonly widget = injectWidget<HeldPaymentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FraudPaymentsStore);
  protected readonly options = readHeldPaymentsOptions(this.widget.options);
  protected readonly payments = this.store.payments(() => ({
    sort: '-risk',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}

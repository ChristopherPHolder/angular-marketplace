import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { OffsetsStore } from '@marketplace/sustainability/offsets/data-access';
import {
  CustomerContributionsOptions,
  readCustomerContributionsOptions,
} from '../customer-contributions-options';

/** Payments that are settled. */
@Component({
  selector: 'sustainability-customer-contributions-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PaymentRow,
    TextPipe,
  ],
  templateUrl: './customer-contributions-widget.html',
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
export class CustomerContributionsWidget {
  private readonly widget = injectWidget<CustomerContributionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OffsetsStore);
  protected readonly options = readCustomerContributionsOptions(
    this.widget.options,
  );
  protected readonly payments = this.store.list(() => ({
    sort: '-settledAt',
    filters: { status: 'paid' },
    pageSize: this.options.count,
  }));
}

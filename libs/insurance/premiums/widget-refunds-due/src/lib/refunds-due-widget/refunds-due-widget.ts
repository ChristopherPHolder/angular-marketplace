import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { PremiumsStore } from '@marketplace/insurance/premiums/data-access';
import {
  RefundsDueOptions,
  readRefundsDueOptions,
} from '../refunds-due-options';

/** Money to give back. */
@Component({
  selector: 'insurance-refunds-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PaymentRow,
    TextPipe,
  ],
  templateUrl: './refunds-due-widget.html',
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
export class RefundsDueWidget {
  private readonly widget = injectWidget<RefundsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PremiumsStore);
  protected readonly options = readRefundsDueOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({
    sort: '-amount',
    filters: { status: 'disputed' },
    pageSize: this.options.count,
  }));
}

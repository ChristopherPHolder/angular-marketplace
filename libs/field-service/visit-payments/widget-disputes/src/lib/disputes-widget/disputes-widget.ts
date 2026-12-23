import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import { DisputesOptions, readDisputesOptions } from '../disputes-options';

/** Payments somebody disputes. */
@Component({
  selector: 'field-service-disputes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PaymentRow,
    TextPipe,
  ],
  templateUrl: './disputes-widget.html',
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
export class DisputesWidget {
  private readonly widget = injectWidget<DisputesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisitPaymentsStore);
  protected readonly options = readDisputesOptions(this.widget.options);
  protected readonly payments = this.store.payments(() => ({
    sort: '-createdAt',
    filters: { status: 'disputed' },
    pageSize: this.options.count,
  }));
}

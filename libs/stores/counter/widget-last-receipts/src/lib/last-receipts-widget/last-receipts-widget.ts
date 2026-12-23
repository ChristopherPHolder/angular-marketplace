import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { CounterStore } from '@marketplace/stores/counter/data-access';
import {
  LastReceiptsOptions,
  readLastReceiptsOptions,
} from '../last-receipts-options';

/** What was paid last. */
@Component({
  selector: 'stores-last-receipts-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PaymentRow, TextPipe],
  templateUrl: './last-receipts-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class LastReceiptsWidget {
  private readonly widget = injectWidget<LastReceiptsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CounterStore);
  protected readonly options = readLastReceiptsOptions(this.widget.options);
  protected readonly payments = this.store.payments(() => ({
    sort: '-createdAt',
    pageSize: this.options.count,
  }));
}

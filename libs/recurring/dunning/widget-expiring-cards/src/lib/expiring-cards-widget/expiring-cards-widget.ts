import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentRow } from '@marketplace/entities/payment/ui';
import { DunningStore } from '@marketplace/recurring/dunning/data-access';
import {
  ExpiringCardsOptions,
  readExpiringCardsOptions,
} from '../expiring-cards-options';

/** Card payments waiting to be settled. */
@Component({
  selector: 'recurring-expiring-cards-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PaymentRow, TextPipe],
  templateUrl: './expiring-cards-widget.html',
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
export class ExpiringCardsWidget {
  private readonly widget = injectWidget<ExpiringCardsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DunningStore);
  protected readonly options = readExpiringCardsOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}

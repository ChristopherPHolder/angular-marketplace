import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PartnerRow } from '@marketplace/entities/partner/ui';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';
import { OutagesOptions, readOutagesOptions } from '../outages-options';

/** Providers that are not taking payments. */
@Component({
  selector: 'treasury-outages-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PartnerRow,
    TextPipe,
  ],
  templateUrl: './outages-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((partners.hasValue() && !partners.value().items.length))`,
  },
})
export class OutagesWidget {
  private readonly widget = injectWidget<OutagesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PaymentProvidersStore);
  protected readonly options = readOutagesOptions(this.widget.options);
  protected readonly partners = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}

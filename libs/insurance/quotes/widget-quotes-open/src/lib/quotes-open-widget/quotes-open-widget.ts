import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import {
  QuotesOpenOptions,
  readQuotesOpenOptions,
} from '../quotes-open-options';

/** Offers waiting for an answer. */
@Component({
  selector: 'insurance-quotes-open-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './quotes-open-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class QuotesOpenWidget {
  private readonly widget = injectWidget<QuotesOpenOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuotesStore);
  protected readonly options = readQuotesOpenOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: 'validUntil',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}

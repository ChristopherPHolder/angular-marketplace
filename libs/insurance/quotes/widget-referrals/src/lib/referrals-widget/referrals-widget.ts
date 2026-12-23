import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import { ReferralsOptions, readReferralsOptions } from '../referrals-options';

/** Requests that need an underwriter. */
@Component({
  selector: 'insurance-referrals-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, QuoteRow, TextPipe],
  templateUrl: './referrals-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class ReferralsWidget {
  private readonly widget = injectWidget<ReferralsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuotesStore);
  protected readonly options = readReferralsOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
}

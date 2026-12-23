import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { OpportunitiesStore } from '@marketplace/quoting/opportunities/data-access';
import {
  ClosingThisMonthOptions,
  readClosingThisMonthOptions,
} from '../closing-this-month-options';

/** Offers that run out first. */
@Component({
  selector: 'quoting-closing-this-month-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './closing-this-month-widget.html',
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
export class ClosingThisMonthWidget {
  private readonly widget = injectWidget<ClosingThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OpportunitiesStore);
  protected readonly options = readClosingThisMonthOptions(this.widget.options);
  protected readonly quotes = this.store.quotes(() => ({
    sort: 'validUntil',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}

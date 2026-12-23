import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { HomeStore } from '@marketplace/quoting/home/data-access';
import { MyQuotesOptions, readMyQuotesOptions } from '../my-quotes-options';

/** The offers somebody made, newest first. */
@Component({
  selector: 'quoting-my-quotes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './my-quotes-widget.html',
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
export class MyQuotesWidget {
  private readonly widget = injectWidget<MyQuotesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  protected readonly options = readMyQuotesOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: '-createdAt',
    filters: { customerId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}

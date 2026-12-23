import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { HomeStore } from '@marketplace/sourcing/home/data-access';
import { MyEventsOptions, readMyEventsOptions } from '../my-events-options';

/** The events somebody runs, newest first. */
@Component({
  selector: 'sourcing-my-events-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, QuoteRow, TextPipe],
  templateUrl: './my-events-widget.html',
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
export class MyEventsWidget {
  private readonly widget = injectWidget<MyEventsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  protected readonly options = readMyEventsOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: '-createdAt',
    filters: { customerId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}

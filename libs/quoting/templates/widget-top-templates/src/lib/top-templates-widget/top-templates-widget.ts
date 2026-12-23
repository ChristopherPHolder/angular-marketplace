import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';
import {
  TopTemplatesOptions,
  readTopTemplatesOptions,
} from '../top-templates-options';

/** Offers that went out, newest first. */
@Component({
  selector: 'quoting-top-templates-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, QuoteRow, TextPipe],
  templateUrl: './top-templates-widget.html',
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
export class TopTemplatesWidget {
  private readonly widget = injectWidget<TopTemplatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TemplatesStore);
  protected readonly options = readTopTemplatesOptions(this.widget.options);
  protected readonly quotes = this.store.quotes(() => ({
    sort: '-createdAt',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}

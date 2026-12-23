import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';
import {
  ReadyToConvertOptions,
  readReadyToConvertOptions,
} from '../ready-to-convert-options';

/** Accepted offers that are not an order yet. */
@Component({
  selector: 'quoting-ready-to-convert-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './ready-to-convert-widget.html',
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
export class ReadyToConvertWidget {
  private readonly widget = injectWidget<ReadyToConvertOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OrderConversionStore);
  protected readonly options = readReadyToConvertOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'accepted' },
    pageSize: this.options.count,
  }));
}

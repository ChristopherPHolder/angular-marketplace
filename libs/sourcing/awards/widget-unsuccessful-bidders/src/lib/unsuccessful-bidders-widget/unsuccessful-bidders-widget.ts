import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { AwardsStore } from '@marketplace/sourcing/awards/data-access';
import {
  UnsuccessfulBiddersOptions,
  readUnsuccessfulBiddersOptions,
} from '../unsuccessful-bidders-options';

/** Bidders who should hear why. */
@Component({
  selector: 'sourcing-unsuccessful-bidders-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './unsuccessful-bidders-widget.html',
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
export class UnsuccessfulBiddersWidget {
  private readonly widget = injectWidget<UnsuccessfulBiddersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AwardsStore);
  protected readonly options = readUnsuccessfulBiddersOptions(
    this.widget.options,
  );
  protected readonly quotes = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'declined' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import {
  ClarificationQueueOptions,
  readClarificationQueueOptions,
} from '../clarification-queue-options';

/** Offers that need a question answered first. */
@Component({
  selector: 'sourcing-clarification-queue-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuoteRow,
    TextPipe,
  ],
  templateUrl: './clarification-queue-widget.html',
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
export class ClarificationQueueWidget {
  private readonly widget = injectWidget<ClarificationQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsForProposalStore);
  protected readonly options = readClarificationQueueOptions(
    this.widget.options,
  );
  protected readonly quotes = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
}

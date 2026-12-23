import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import {
  QuoteRequestOptions,
  readQuoteRequestOptions,
} from '../quote-request-options';
import { QUOTE_REQUEST_QUESTIONS } from '../quote-request-questions';

/** Asks for a price for what somebody has in mind. */
@Component({
  selector: 'product-quote-request-widget',
  imports: [Alert, EmptyState, FormSuccess, SchemaForm, TextPipe],
  templateUrl: './quote-request-widget.html',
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
    .view {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      .view {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class QuoteRequestWidget {
  private readonly widget = injectWidget<QuoteRequestOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readQuoteRequestOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() =>
        this.store.send('quote-request', answers, this.listingId),
      ),
    );
  }
  protected readonly questions = QUOTE_REQUEST_QUESTIONS;
}

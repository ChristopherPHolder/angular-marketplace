import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import {
  QuoteRequestOptions,
  readQuoteRequestOptions,
} from '../quote-request-options';
import { QUOTE_REQUEST_QUESTIONS } from '../quote-request-questions';

/** Asks for a price for what somebody has in mind. */
@Component({
  selector: 'product-quote-request-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
      [isMissing]="!listingId"
    />
  `,
})
export class QuoteRequestWidget {
  private readonly widget = injectWidget<QuoteRequestOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readQuoteRequestOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('quote-request', answers, this.listingId);
  protected readonly questions = QUOTE_REQUEST_QUESTIONS;
}

import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import {
  DocumentRequestOptions,
  readDocumentRequestOptions,
} from '../document-request-options';
import { DOCUMENT_REQUEST_QUESTIONS } from '../document-request-questions';

/** Asks the seller for a paper that isn’t shown. */
@Component({
  selector: 'product-document-request-widget',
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
export class DocumentRequestWidget {
  private readonly widget = injectWidget<DocumentRequestOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readDocumentRequestOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('document-request', answers, this.listingId);
  protected readonly questions = DOCUMENT_REQUEST_QUESTIONS;
}

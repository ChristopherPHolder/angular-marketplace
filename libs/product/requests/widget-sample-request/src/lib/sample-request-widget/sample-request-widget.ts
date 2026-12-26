import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import {
  SampleRequestOptions,
  readSampleRequestOptions,
} from '../sample-request-options';
import { SAMPLE_REQUEST_QUESTIONS } from '../sample-request-questions';

/** Asks for a piece to try before ordering. */
@Component({
  selector: 'product-sample-request-widget',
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
export class SampleRequestWidget {
  private readonly widget = injectWidget<SampleRequestOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readSampleRequestOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('sample-request', answers, this.listingId);
  protected readonly questions = SAMPLE_REQUEST_QUESTIONS;
}

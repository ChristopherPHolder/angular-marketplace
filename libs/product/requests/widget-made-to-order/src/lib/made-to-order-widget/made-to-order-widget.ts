import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import {
  MadeToOrderOptions,
  readMadeToOrderOptions,
} from '../made-to-order-options';
import { MADE_TO_ORDER_QUESTIONS } from '../made-to-order-questions';

/** Asks for one made to measure. */
@Component({
  selector: 'product-made-to-order-widget',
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
export class MadeToOrderWidget {
  private readonly widget = injectWidget<MadeToOrderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readMadeToOrderOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('made-to-order', answers, this.listingId);
  protected readonly questions = MADE_TO_ORDER_QUESTIONS;
}

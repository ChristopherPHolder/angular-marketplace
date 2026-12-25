import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import {
  PriceAlertOptions,
  readPriceAlertOptions,
} from '../price-alert-options';
import { PRICE_ALERT_QUESTIONS } from '../price-alert-questions';

/** Tells somebody when it costs what they want to pay. */
@Component({
  selector: 'listing-price-alert-widget',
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
export class PriceAlertWidget {
  private readonly widget = injectWidget<PriceAlertOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PricingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readPriceAlertOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('price-alert', answers, this.listingId);
  protected readonly questions = PRICE_ALERT_QUESTIONS;
}

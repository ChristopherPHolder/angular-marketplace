import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PRICE_ADVICE_FIELDS,
  PRICE_ADVICE_OUTCOMES,
  workOutPriceAdvice,
} from '../price-advice-numbers';
import {
  PriceAdviceOptions,
  readPriceAdviceOptions,
} from '../price-advice-options';

/** What a lower price does to what you get. */
@Component({
  selector: 'seller-success-price-advice-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class PriceAdviceWidget {
  private readonly widget = injectWidget<PriceAdviceOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPriceAdviceOptions(this.widget.options);
  protected readonly fields = PRICE_ADVICE_FIELDS;
  protected readonly outcomes = PRICE_ADVICE_OUTCOMES;
  protected readonly workOut = workOutPriceAdvice;
}

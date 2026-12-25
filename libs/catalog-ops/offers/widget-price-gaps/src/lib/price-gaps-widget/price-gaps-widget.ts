import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PRICE_GAPS_FIELDS,
  PRICE_GAPS_OUTCOMES,
  workOutPriceGaps,
} from '../price-gaps-numbers';
import { PriceGapsOptions, readPriceGapsOptions } from '../price-gaps-options';

/** How far an offer is from the cheapest. */
@Component({
  selector: 'catalog-ops-price-gaps-widget',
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
export class PriceGapsWidget {
  private readonly widget = injectWidget<PriceGapsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPriceGapsOptions(this.widget.options);
  protected readonly fields = PRICE_GAPS_FIELDS;
  protected readonly outcomes = PRICE_GAPS_OUTCOMES;
  protected readonly workOut = workOutPriceGaps;
}

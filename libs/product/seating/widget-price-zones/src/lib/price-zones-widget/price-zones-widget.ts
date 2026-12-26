import { Component } from '@angular/core';
import { PlanColumns, PlanTable } from '@marketplace/core/catalog/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PriceZonesOptions,
  readPriceZonesOptions,
} from '../price-zones-options';

/** What a seat costs in each zone. */
@Component({
  selector: 'product-price-zones-widget',
  imports: [PlanColumns, PlanTable, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      @switch (design) {
        @case ('table') {
          <core-plan-table
            [label]="options.title"
            [plans]="options.plans"
            per="a seat"
            action="Take seats here"
          />
        }
        @default {
          <core-plan-columns
            [plans]="options.plans"
            per="a seat"
            action="Take seats here"
          />
        }
      }</ng-template
  ></core-widget-frame>`,
})
export class PriceZonesWidget {
  private readonly widget = injectWidget<PriceZonesOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readPriceZonesOptions(this.widget.options);
}

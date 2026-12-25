import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TRADE_IN_VALUE_FIELDS,
  TRADE_IN_VALUE_OUTCOMES,
  workOutTradeInValue,
} from '../trade-in-value-numbers';
import {
  TradeInValueOptions,
  readTradeInValueOptions,
} from '../trade-in-value-options';

/** About what the market gives for something used. */
@Component({
  selector: 'repairs-trade-in-value-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
          hint="The exact offer comes after we have seen it."
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class TradeInValueWidget {
  private readonly widget = injectWidget<TradeInValueOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTradeInValueOptions(this.widget.options);
  protected readonly fields = TRADE_IN_VALUE_FIELDS;
  protected readonly outcomes = TRADE_IN_VALUE_OUTCOMES;
  protected readonly workOut = workOutTradeInValue;
}

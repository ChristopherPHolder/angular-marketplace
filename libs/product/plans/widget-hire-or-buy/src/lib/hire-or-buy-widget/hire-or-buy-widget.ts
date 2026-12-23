import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HireOrBuyColumns } from '../hire-or-buy-columns/hire-or-buy-columns';
import { HireOrBuyOptions, readHireOrBuyOptions } from '../hire-or-buy-options';
import { HireOrBuyTable } from '../hire-or-buy-table/hire-or-buy-table';

/** What it costs to hire it, beside what it costs to own it. */
@Component({
  selector: 'product-hire-or-buy-widget',
  imports: [HireOrBuyColumns, HireOrBuyTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @switch (design) {
      @case ('table') {
        <product-hire-or-buy-table
          [options]="options"
          [plans]="options.plans"
        />
      }
      @default {
        <product-hire-or-buy-columns [plans]="options.plans" />
      }
    }`,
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
  `,
})
export class HireOrBuyWidget {
  private readonly widget = injectWidget<HireOrBuyOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readHireOrBuyOptions(this.widget.options);
}

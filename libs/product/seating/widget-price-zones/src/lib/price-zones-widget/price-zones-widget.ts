import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PriceZonesColumns } from '../price-zones-columns/price-zones-columns';
import {
  PriceZonesOptions,
  readPriceZonesOptions,
} from '../price-zones-options';
import { PriceZonesTable } from '../price-zones-table/price-zones-table';

/** What a seat costs in each zone. */
@Component({
  selector: 'product-price-zones-widget',
  imports: [PriceZonesColumns, PriceZonesTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @switch (design) {
      @case ('table') {
        <product-price-zones-table
          [options]="options"
          [plans]="options.plans"
        />
      }
      @default {
        <product-price-zones-columns [plans]="options.plans" />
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
export class PriceZonesWidget {
  private readonly widget = injectWidget<PriceZonesOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readPriceZonesOptions(this.widget.options);
}

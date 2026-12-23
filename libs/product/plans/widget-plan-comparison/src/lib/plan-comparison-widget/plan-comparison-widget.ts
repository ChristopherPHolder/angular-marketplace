import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PlanComparisonColumns } from '../plan-comparison-columns/plan-comparison-columns';
import {
  PlanComparisonOptions,
  readPlanComparisonOptions,
} from '../plan-comparison-options';
import { PlanComparisonTable } from '../plan-comparison-table/plan-comparison-table';

/** The offers side by side, with what each includes. */
@Component({
  selector: 'product-plan-comparison-widget',
  imports: [PlanComparisonColumns, PlanComparisonTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @switch (design) {
      @case ('table') {
        <product-plan-comparison-table
          [options]="options"
          [plans]="options.plans"
        />
      }
      @default {
        <product-plan-comparison-columns [plans]="options.plans" />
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
export class PlanComparisonWidget {
  private readonly widget = injectWidget<PlanComparisonOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readPlanComparisonOptions(this.widget.options);
}

import { Component, computed } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  DropOffStepOptions,
  readDropOffStepOptions,
} from '../drop-off-step-options';

/** The steps of the journey that lose most. */
@Component({
  selector: 'personalization-drop-off-step-widget',
  imports: [BreakdownTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-breakdown-table
      hideLabel
      hideShares
      [label]="options.title"
      partLabel="Step"
      valueLabel="People lost"
      [parts]="entries()"
      [format]="{ maximumFractionDigits: 1 }"
    />`,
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
export class DropOffStepWidget {
  private readonly widget = injectWidget<DropOffStepOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readDropOffStepOptions(this.widget.options);
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.options.rows
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

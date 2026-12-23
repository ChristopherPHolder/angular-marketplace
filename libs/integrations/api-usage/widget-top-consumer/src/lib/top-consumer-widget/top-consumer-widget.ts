import { Component, computed } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TopConsumerOptions,
  readTopConsumerOptions,
} from '../top-consumer-options';

/** Who calls the interface most. */
@Component({
  selector: 'integrations-top-consumer-widget',
  imports: [BreakdownTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-breakdown-table
      hideLabel
      [label]="options.title"
      partLabel="Application"
      valueLabel="Calls today"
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
export class TopConsumerWidget {
  private readonly widget = injectWidget<TopConsumerOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTopConsumerOptions(this.widget.options);
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.options.rows
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

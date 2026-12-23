import { Component, computed } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  CommentsReceivedOptions,
  readCommentsReceivedOptions,
} from '../comments-received-options';

/** Which drafts people had the most to say about. */
@Component({
  selector: 'trust-safety-comments-received-widget',
  imports: [BreakdownTable, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-breakdown-table
      hideLabel
      hideShares
      [label]="options.title"
      partLabel="Draft"
      valueLabel="Comments"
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
export class CommentsReceivedWidget {
  private readonly widget = injectWidget<CommentsReceivedOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readCommentsReceivedOptions(this.widget.options);
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.options.rows
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

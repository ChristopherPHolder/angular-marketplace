import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';
import {
  EvaluationsTodayOptions,
  readEvaluationsTodayOptions,
} from '../evaluations-today-options';

/** Rules that decided most often. */
@Component({
  selector: 'rules-engine-evaluations-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (businessRules.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'No rule was evaluated' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Rule"
          valueLabel="Decisions"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (businessRules.error()) {
      <core-error-message
        message="We couldn’t load the rules"
        (retry)="businessRules.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !rows().length))`,
  },
})
export class EvaluationsTodayWidget {
  private readonly widget = injectWidget<EvaluationsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readEvaluationsTodayOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.businessRules.hasValue()
      ? (this.businessRules.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.matches })),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

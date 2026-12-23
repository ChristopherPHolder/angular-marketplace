import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/trust-safety/home/data-access';
import {
  RepeatOffendersOptions,
  readRepeatOffendersOptions,
} from '../repeat-offenders-options';

/** Who was reported most often. */
@Component({
  selector: 'trust-safety-repeat-offenders-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (abuseReports.hasValue()) {
      @if (!abuseReports.value().items.length) {
        <ds-empty-state [heading]="'Nobody was reported' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Person"
          valueLabel="Reports"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (abuseReports.error()) {
      <core-error-message
        message="We couldn’t load the reports"
        (retry)="abuseReports.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((abuseReports.hasValue() && !abuseReports.value().items.length))`,
  },
})
export class RepeatOffendersWidget {
  private readonly widget = injectWidget<RepeatOffendersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readRepeatOffendersOptions(this.widget.options);
  protected readonly abuseReports = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.abuseReports.hasValue()
      ? (this.abuseReports.value()?.items ?? [])
      : []) {
      const key = String(one.reportedUserName ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

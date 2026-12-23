import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import {
  FailedChecksOptions,
  readFailedChecksOptions,
} from '../failed-checks-options';

/** What the groups are called. */
const FAILED_CHECKS_GROUPS: Readonly<Record<string, string>> = {
  planned: 'Planned',
  rolling: 'Rolling out',
  live: 'Live',
  'rolled-back': 'Taken back',
  cancelled: 'Cancelled',
};

/** How releases went, including the ones rolled back. */
@Component({
  selector: 'rules-engine-failed-checks-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (releases.hasValue()) {
      @if (!releases.value().items.length) {
        <ds-empty-state [heading]="'No releases yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Releases"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (releases.error()) {
      <core-error-message
        message="We couldn’t load the releases"
        (retry)="releases.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((releases.hasValue() && !releases.value().items.length))`,
  },
})
export class FailedChecksWidget {
  private readonly widget = injectWidget<FailedChecksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleReleasesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readFailedChecksOptions(this.widget.options);
  protected readonly releases = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.releases.hasValue()
      ? (this.releases.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FAILED_CHECKS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

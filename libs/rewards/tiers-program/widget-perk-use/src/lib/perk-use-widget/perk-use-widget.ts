import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';
import { PerkUseOptions, readPerkUseOptions } from '../perk-use-options';

/** Levels by how many are in them. */
@Component({
  selector: 'rewards-perk-use-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (plans.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No levels yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Level"
          valueLabel="Members"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (plans.error()) {
      <core-error-message
        message="We couldn’t load the plans"
        (retry)="plans.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !rows().length))`,
  },
})
export class PerkUseWidget {
  private readonly widget = injectWidget<PerkUseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TiersProgramStore);
  protected readonly options = readPerkUseOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.plans.hasValue() ? (this.plans.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.subscribers }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

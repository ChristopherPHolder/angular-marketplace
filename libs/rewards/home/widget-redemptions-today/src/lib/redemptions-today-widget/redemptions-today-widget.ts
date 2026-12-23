import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/rewards/home/data-access';
import {
  RedemptionsTodayOptions,
  readRedemptionsTodayOptions,
} from '../redemptions-today-options';

/** Rewards that were taken most often. */
@Component({
  selector: 'rewards-redemptions-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (rewards.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'Nothing was redeemed' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Reward"
          valueLabel="Taken"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (rewards.error()) {
      <core-error-message
        message="We couldn’t load the rewards"
        (retry)="rewards.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rows().length))`,
  },
})
export class RedemptionsTodayWidget {
  private readonly widget = injectWidget<RedemptionsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readRedemptionsTodayOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.rewards.hasValue() ? (this.rewards.value()?.items ?? []) : []).map(
      (one) => ({ label: one.title, value: one.redeemed }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

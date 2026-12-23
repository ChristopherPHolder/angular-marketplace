import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import {
  JoinedTodayOptions,
  readJoinedTodayOptions,
} from '../joined-today-options';

/** Prizes by how many claimed them. */
@Component({
  selector: 'rewards-joined-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (rewards.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No challenge runs' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Prize"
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
export class JoinedTodayWidget {
  private readonly widget = injectWidget<JoinedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ChallengesStore);
  protected readonly options = readJoinedTodayOptions(this.widget.options);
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

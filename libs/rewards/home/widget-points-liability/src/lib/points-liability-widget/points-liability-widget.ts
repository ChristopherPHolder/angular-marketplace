import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/rewards/home/data-access';
import {
  PointsLiabilityOptions,
  readPointsLiabilityOptions,
} from '../points-liability-options';

/** What the groups are called. */
const POINTS_LIABILITY_GROUPS: Readonly<Record<string, string>> = {
  voucher: 'Voucher',
  service: 'Service',
  goods: 'Goods',
};

/** Points that offered rewards would take, by kind. */
@Component({
  selector: 'rewards-points-liability-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (rewards.hasValue()) {
      @if (!rewards.value().items.length) {
        <ds-empty-state [heading]="'No rewards yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Points"
          [parts]="entries()"
          [format]="format()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rewards.value().items.length))`,
  },
})
export class PointsLiabilityWidget {
  private readonly widget = injectWidget<PointsLiabilityOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly texts = inject(Texts);
  protected readonly options = readPointsLiabilityOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.rewards.hasValue()
      ? (this.rewards.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.points ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(POINTS_LIABILITY_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

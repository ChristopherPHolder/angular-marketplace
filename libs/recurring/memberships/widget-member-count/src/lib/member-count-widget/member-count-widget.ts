import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MembershipsStore } from '@marketplace/recurring/memberships/data-access';
import {
  MemberCountOptions,
  readMemberCountOptions,
} from '../member-count-options';

/** How many belong to each plan. */
@Component({
  selector: 'recurring-member-count-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (plans.hasValue()) {
      @if (!plans.value().items.length) {
        <ds-empty-state [heading]="'No plan has members' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Plan"
          valueLabel="Members"
          [parts]="entries()"
          [format]="format()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class MemberCountWidget {
  private readonly widget = injectWidget<MemberCountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MembershipsStore);
  protected readonly options = readMemberCountOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.plans.hasValue()
      ? (this.plans.value()?.items ?? [])
      : []) {
      const key = String(one.name ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.subscribers ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

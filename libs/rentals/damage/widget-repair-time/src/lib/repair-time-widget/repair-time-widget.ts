import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DamageStore } from '@marketplace/rentals/damage/data-access';
import {
  RepairTimeOptions,
  readRepairTimeOptions,
} from '../repair-time-options';

/** What the groups are called. */
const REPAIR_TIME_GROUPS: Readonly<Record<string, string>> = {
  open: 'Open',
  'waiting-for-seller': 'Waiting for the seller',
  'waiting-for-buyer': 'Waiting for the buyer',
  escalated: 'We are looking into it',
  decided: 'Decided',
  withdrawn: 'Withdrawn',
};

/** How damage reports are spread over their states. */
@Component({
  selector: 'rentals-repair-time-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (claims.hasValue()) {
      @if (!claims.value().items.length) {
        <ds-empty-state
          [heading]="'No damage was reported' | text"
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
          partLabel="State"
          valueLabel="Reports"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (claims.error()) {
      <core-error-message
        message="We couldn’t load the claims"
        (retry)="claims.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class RepairTimeWidget {
  private readonly widget = injectWidget<RepairTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DamageStore);
  private readonly texts = inject(Texts);
  protected readonly options = readRepairTimeOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.claims.hasValue()
      ? (this.claims.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(REPAIR_TIME_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

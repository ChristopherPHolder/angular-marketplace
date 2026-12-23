import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import {
  SavedEmissionsOptions,
  readSavedEmissionsOptions,
} from '../saved-emissions-options';

/** What the groups are called. */
const SAVED_EMISSIONS_GROUPS: Readonly<Record<string, string>> = {
  setup: 'Being set up',
  active: 'In use',
  paused: 'Paused',
  ended: 'Ended',
};

/** Carriers counted by state. */
@Component({
  selector: 'sustainability-saved-emissions-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (carriers.hasValue()) {
      @if (!carriers.value().items.length) {
        <ds-empty-state
          [heading]="'There are no carriers' | text"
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
          valueLabel="Carriers"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (carriers.error()) {
      <core-error-message
        message="We couldn’t load the carriers"
        (retry)="carriers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((carriers.hasValue() && !carriers.value().items.length))`,
  },
})
export class SavedEmissionsWidget {
  private readonly widget = injectWidget<SavedEmissionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LowImpactDeliveryStore);
  private readonly texts = inject(Texts);
  protected readonly options = readSavedEmissionsOptions(this.widget.options);
  protected readonly carriers = this.store.carriers(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.carriers.hasValue()
      ? (this.carriers.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SAVED_EMISSIONS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';
import {
  CrowdedFloorsOptions,
  readCrowdedFloorsOptions,
} from '../crowded-floors-options';

/** What the groups are called. */
const CROWDED_FLOORS_GROUPS: Readonly<Record<string, string>> = {
  requested: 'Requested',
  confirmed: 'Confirmed',
  completed: 'Completed',
  declined: 'Declined',
  cancelled: 'Cancelled',
  missed: 'Nobody came',
};

/** Bookings counted by state. */
@Component({
  selector: 'facilities-crowded-floors-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (bookings.hasValue()) {
      @if (!bookings.value().items.length) {
        <ds-empty-state [heading]="'Nothing is booked' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Bookings"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (bookings.error()) {
      <core-error-message
        message="We couldn’t load the bookings"
        (retry)="bookings.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class CrowdedFloorsWidget {
  private readonly widget = injectWidget<CrowdedFloorsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpacesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCrowdedFloorsOptions(this.widget.options);
  protected readonly bookings = this.store.bookings(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.bookings.hasValue()
      ? (this.bookings.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CROWDED_FLOORS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

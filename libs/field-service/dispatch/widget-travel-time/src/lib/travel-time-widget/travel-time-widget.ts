import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import {
  TravelTimeOptions,
  readTravelTimeOptions,
} from '../travel-time-options';

/** What the groups are called. */
const TRAVEL_TIME_GROUPS: Readonly<Record<string, string>> = {
  planned: 'Planned',
  driving: 'Under way',
  finished: 'Finished',
  cancelled: 'Cancelled',
};

/** Kilometres by where the tour stands. */
@Component({
  selector: 'field-service-travel-time-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (routes.hasValue()) {
      @if (!routes.value().items.length) {
        <ds-empty-state [heading]="'Nobody has driven' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Kilometres"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (routes.error()) {
      <core-error-message
        message="We couldn’t load the rounds"
        (retry)="routes.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((routes.hasValue() && !routes.value().items.length))`,
  },
})
export class TravelTimeWidget {
  private readonly widget = injectWidget<TravelTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispatchStore);
  private readonly texts = inject(Texts);
  protected readonly options = readTravelTimeOptions(this.widget.options);
  protected readonly routes = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.routes.hasValue()
      ? (this.routes.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.distance ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(TRAVEL_TIME_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import { SpaceLeftOptions, readSpaceLeftOptions } from '../space-left-options';

/** What the groups are called. */
const SPACE_LEFT_GROUPS: Readonly<Record<string, string>> = {
  planned: 'Planned',
  open: 'Open',
  'on-a-break': 'Closed for now',
  closed: 'Closed for good',
};

/** Floor area by where stores stand. */
@Component({
  selector: 'planning-space-left-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stores.hasValue()) {
      @if (!stores.value().items.length) {
        <ds-empty-state [heading]="'There are no stores' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Area"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (stores.error()) {
      <core-error-message
        message="We couldn’t load the stores"
        (retry)="stores.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class SpaceLeftWidget {
  private readonly widget = injectWidget<SpaceLeftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CapacityStore);
  private readonly texts = inject(Texts);
  protected readonly options = readSpaceLeftOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.stores.hasValue()
      ? (this.stores.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.area ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SPACE_LEFT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

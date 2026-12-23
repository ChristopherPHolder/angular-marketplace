import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TodayStore } from '@marketplace/repairs/today/data-access';
import {
  WorkshopLoadOptions,
  readWorkshopLoadOptions,
} from '../workshop-load-options';

/** What the groups are called. */
const WORKSHOP_LOAD_GROUPS: Readonly<Record<string, string>> = {
  received: 'Received',
  diagnosed: 'Waiting for a yes',
  working: 'In work',
  ready: 'Ready to collect',
  returned: 'Returned',
  cancelled: 'Cancelled',
};

/** How many repairs are at which step. */
@Component({
  selector: 'repairs-workshop-load-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (repairs.hasValue()) {
      @if (!repairs.value().items.length) {
        <ds-empty-state
          [heading]="'The workshop has nothing to do' | text"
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
          partLabel="Step"
          valueLabel="Repairs"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (repairs.error()) {
      <core-error-message
        message="We couldn’t load the repairs"
        (retry)="repairs.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((repairs.hasValue() && !repairs.value().items.length))`,
  },
})
export class WorkshopLoadWidget {
  private readonly widget = injectWidget<WorkshopLoadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  private readonly texts = inject(Texts);
  protected readonly options = readWorkshopLoadOptions(this.widget.options);
  protected readonly repairs = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.repairs.hasValue()
      ? (this.repairs.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(WORKSHOP_LOAD_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

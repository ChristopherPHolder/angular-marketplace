import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { PartsUsedOptions, readPartsUsedOptions } from '../parts-used-options';

/** What the groups are called. */
const PARTS_USED_GROUPS: Readonly<Record<string, string>> = {
  available: 'Available',
  checking: 'Being checked',
  blocked: 'Blocked',
  'written-off': 'Written off',
};

/** Parts counted by their state. */
@Component({
  selector: 'field-service-parts-used-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stockItems.hasValue()) {
      @if (!stockItems.value().items.length) {
        <ds-empty-state [heading]="'No parts on board' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Parts"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (stockItems.error()) {
      <core-error-message
        message="We couldn’t load the stock"
        (retry)="stockItems.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class PartsUsedWidget {
  private readonly widget = injectWidget<PartsUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PartsOnVanStore);
  private readonly texts = inject(Texts);
  protected readonly options = readPartsUsedOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.stockItems.hasValue()
      ? (this.stockItems.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.quantity ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(PARTS_USED_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

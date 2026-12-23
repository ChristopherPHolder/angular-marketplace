import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PackagingFootprintStore } from '@marketplace/sustainability/packaging-footprint/data-access';
import {
  RecyclableShareOptions,
  readRecyclableShareOptions,
} from '../recyclable-share-options';

/** What the groups are called. */
const RECYCLABLE_SHARE_GROUPS: Readonly<Record<string, string>> = {
  single: 'Single item',
  set: 'Set',
  part: 'Spare part',
};

/** Items counted by kind. */
@Component({
  selector: 'sustainability-recyclable-share-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!items.value().items.length) {
        <ds-empty-state [heading]="'There are no items' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Items"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (items.error()) {
      <core-error-message
        message="We couldn’t load the items"
        (retry)="items.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class RecyclableShareWidget {
  private readonly widget = injectWidget<RecyclableShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PackagingFootprintStore);
  private readonly texts = inject(Texts);
  protected readonly options = readRecyclableShareOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.items.hasValue()
      ? (this.items.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(RECYCLABLE_SHARE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

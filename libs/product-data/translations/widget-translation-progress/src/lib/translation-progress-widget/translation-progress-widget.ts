import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TranslationsStore } from '@marketplace/product-data/translations/data-access';
import {
  TranslationProgressOptions,
  readTranslationProgressOptions,
} from '../translation-progress-options';

/** How many items are ready to be translated. */
@Component({
  selector: 'product-data-translation-progress-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'There are no items yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="State"
          valueLabel="Items"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !rows().length))`,
  },
})
export class TranslationProgressWidget {
  private readonly widget = injectWidget<TranslationProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TranslationsStore);
  protected readonly options = readTranslationProgressOptions(
    this.widget.options,
  );
  protected readonly items = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() => {
    const items = this.items.hasValue()
      ? (this.items.value()?.items ?? [])
      : [];
    const groups = [
      ['approved', 'Ready to translate'],
      ['review', 'Waiting for approval'],
      ['draft', 'Still being written'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items.filter((one) => one.status === value).length,
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}

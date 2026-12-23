import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FactModelsStore } from '@marketplace/rules-engine/fact-models/data-access';
import {
  MissingValuesOptions,
  readMissingValuesOptions,
} from '../missing-values-options';

/** What the groups are called. */
const MISSING_VALUES_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  review: 'In review',
  final: 'Final',
  expired: 'Expired',
  archived: 'Archived',
  deleted: 'Deleted',
};

/** Fact descriptions by how finished they are. */
@Component({
  selector: 'rules-engine-missing-values-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (documents.hasValue()) {
      @if (!documents.value().items.length) {
        <ds-empty-state
          [heading]="'No facts are described' | text"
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
          valueLabel="Models"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (documents.error()) {
      <core-error-message
        message="We couldn’t load the documents"
        (retry)="documents.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class MissingValuesWidget {
  private readonly widget = injectWidget<MissingValuesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FactModelsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readMissingValuesOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.documents.hasValue()
      ? (this.documents.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(MISSING_VALUES_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

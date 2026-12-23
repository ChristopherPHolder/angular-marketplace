import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import {
  DutyEstimateOptions,
  readDutyEstimateOptions,
} from '../duty-estimate-options';

/** What the groups are called. */
const DUTY_ESTIMATE_GROUPS: Readonly<Record<string, string>> = {
  contract: 'Contract',
  certificate: 'Certificate',
  policy: 'Policy',
  handbook: 'Handbook page',
  record: 'Record',
  report: 'Report',
};

/** Declared amounts by kind of paper. */
@Component({
  selector: 'shipping-desk-duty-estimate-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (documents.hasValue()) {
      @if (!documents.value().items.length) {
        <ds-empty-state [heading]="'No estimates yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Paper"
          valueLabel="Amount"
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
export class DutyEstimateWidget {
  private readonly widget = injectWidget<DutyEstimateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomsPapersStore);
  private readonly texts = inject(Texts);
  protected readonly options = readDutyEstimateOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly format = computed(() => ({
    style: 'currency' as const,
    currency: this.currency(),
    maximumFractionDigits: 0,
  }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.documents.hasValue()
      ? (this.documents.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(DUTY_ESTIMATE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

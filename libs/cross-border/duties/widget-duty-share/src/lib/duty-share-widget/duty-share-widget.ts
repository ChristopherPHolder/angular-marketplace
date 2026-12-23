import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DutyShareOptions, readDutyShareOptions } from '../duty-share-options';

/** What the groups are called. */
const DUTY_SHARE_GROUPS: Readonly<Record<string, string>> = {
  pricing: 'Pricing',
  delivery: 'Delivery',
  trust: 'Trust',
  rewards: 'Rewards',
};

/** Rules by what they concern. */
@Component({
  selector: 'cross-border-duty-share-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (businessRules.hasValue()) {
      @if (!businessRules.value().items.length) {
        <ds-empty-state [heading]="'No rules yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Area"
          valueLabel="Rules"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (businessRules.error()) {
      <core-error-message
        message="We couldn’t load the rules"
        (retry)="businessRules.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class DutyShareWidget {
  private readonly widget = injectWidget<DutyShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DutiesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readDutyShareOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.businessRules.hasValue()
      ? (this.businessRules.value()?.items ?? [])
      : []) {
      const key = String(one.area ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(DUTY_SHARE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

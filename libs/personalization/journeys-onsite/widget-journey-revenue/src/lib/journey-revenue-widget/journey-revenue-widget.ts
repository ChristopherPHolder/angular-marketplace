import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { JourneysOnsiteStore } from '@marketplace/personalization/journeys-onsite/data-access';
import {
  JourneyRevenueOptions,
  readJourneyRevenueOptions,
} from '../journey-revenue-options';

/** What the groups are called. */
const JOURNEY_REVENUE_GROUPS: Readonly<Record<string, string>> = {
  views: 'More views',
  sales: 'More sales',
  messages: 'More messages',
  awareness: 'Be known',
};

/** What journeys sell, by their aim. */
@Component({
  selector: 'personalization-journey-revenue-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (campaigns.hasValue()) {
      @if (!campaigns.value().items.length) {
        <ds-empty-state [heading]="'No journey yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Aim"
          valueLabel="Sales"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (campaigns.error()) {
      <core-error-message
        message="We couldn’t load the campaigns"
        (retry)="campaigns.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((campaigns.hasValue() && !campaigns.value().items.length))`,
  },
})
export class JourneyRevenueWidget {
  private readonly widget = injectWidget<JourneyRevenueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(JourneysOnsiteStore);
  private readonly texts = inject(Texts);
  protected readonly options = readJourneyRevenueOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.campaigns.hasValue()
      ? (this.campaigns.value()?.items ?? [])
      : []) {
      const key = String(one.goal ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.sales ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(JOURNEY_REVENUE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

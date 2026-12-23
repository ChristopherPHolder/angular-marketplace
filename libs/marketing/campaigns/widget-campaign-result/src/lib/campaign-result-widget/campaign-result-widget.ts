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
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';
import {
  CampaignResultOptions,
  readCampaignResultOptions,
} from '../campaign-result-options';

/** What the groups are called. */
const CAMPAIGN_RESULT_GROUPS: Readonly<Record<string, string>> = {
  email: 'Email',
  push: 'Push message',
  social: 'Social',
  onsite: 'On the site',
};

/** What campaigns spent, by channel. */
@Component({
  selector: 'marketing-campaign-result-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (marketingCampaigns.hasValue()) {
      @if (!marketingCampaigns.value().items.length) {
        <ds-empty-state [heading]="'No campaign ran' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Channel"
          valueLabel="Spent"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (marketingCampaigns.error()) {
      <core-error-message
        message="We couldn’t load the marketing campaigns"
        (retry)="marketingCampaigns.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((marketingCampaigns.hasValue() && !marketingCampaigns.value().items.length))`,
  },
})
export class CampaignResultWidget {
  private readonly widget = injectWidget<CampaignResultOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CampaignsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCampaignResultOptions(this.widget.options);
  protected readonly marketingCampaigns = this.store.list(() => ({
    pageSize: 100,
  }));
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
    for (const one of this.marketingCampaigns.hasValue()
      ? (this.marketingCampaigns.value()?.items ?? [])
      : []) {
      const key = String(one.channel ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.spent?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CAMPAIGN_RESULT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

import { Component, computed, inject } from '@angular/core';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CampaignSplitOptions,
  readCampaignSplitOptions,
} from '../campaign-split-options';

/** What the groups are called. */
const CAMPAIGN_SPLIT_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  planned: 'Planned',
  active: 'Active',
  paused: 'Paused',
  ended: 'Ended',
};

/** How the campaigns are spread. */
@Component({
  selector: 'contract-pricing-campaign-split-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (promotions.hasValue()) {
      @if (!promotions.value().items.length) {
        <ds-empty-state
          [heading]="'No campaign is planned' | text"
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
          valueLabel="Campaigns"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (promotions.error()) {
      <core-error-message
        message="We couldn’t load the promotions"
        (retry)="promotions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class CampaignSplitWidget {
  private readonly widget = injectWidget<CampaignSplitOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PromotionBudgetsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCampaignSplitOptions(this.widget.options);
  protected readonly promotions = this.store.promotions(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.promotions.hasValue()
      ? (this.promotions.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CAMPAIGN_SPLIT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

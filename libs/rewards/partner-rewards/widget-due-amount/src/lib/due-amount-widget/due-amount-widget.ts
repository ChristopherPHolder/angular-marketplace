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
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { DueAmountOptions, readDueAmountOptions } from '../due-amount-options';

/** What the groups are called. */
const DUE_AMOUNT_GROUPS: Readonly<Record<string, string>> = {
  affiliate: 'Recommends us',
  creator: 'Creator',
  agency: 'Agency',
  technology: 'Technology',
};

/** What partners have earned, by kind. */
@Component({
  selector: 'rewards-due-amount-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (partners.hasValue()) {
      @if (!partners.value().items.length) {
        <ds-empty-state [heading]="'Nothing is due' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Earned"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (partners.error()) {
      <core-error-message
        message="We couldn’t load the partners"
        (retry)="partners.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((partners.hasValue() && !partners.value().items.length))`,
  },
})
export class DueAmountWidget {
  private readonly widget = injectWidget<DueAmountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PartnerRewardsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readDueAmountOptions(this.widget.options);
  protected readonly partners = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.partners.hasValue()
      ? (this.partners.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.earned?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(DUE_AMOUNT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

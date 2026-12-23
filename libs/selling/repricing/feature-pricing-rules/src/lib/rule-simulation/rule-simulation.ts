import { Component, computed, inject, input } from '@angular/core';
import { AreaChart } from '@marketplace/core/charts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  MarketPrices,
  PricingRule,
  priceOverTime,
  simulate,
} from '@marketplace/selling/repricing/util';

const MOST = 6;
const WEEKS = 12;

/** What a rule would do with the things somebody really sells, while they still write it. */
@Component({
  selector: 'selling-rule-simulation',
  imports: [AreaChart, MoneyPipe, TextPipe],
  templateUrl: './rule-simulation.html',
  styleUrl: './rule-simulation.scss',
})
export class RuleSimulation {
  private readonly texts = inject(Texts);
  private readonly currency = inject(MarketStore).configuration().currency;

  readonly rule = input.required<PricingRule>();
  readonly listings = input.required<readonly Listing[]>();
  readonly market = input.required<MarketPrices>();

  private readonly now = new Date();
  protected readonly result = computed(() =>
    simulate(this.rule(), this.listings(), this.market(), this.now),
  );
  protected readonly shown = computed(() => this.result().lines.slice(0, MOST));
  /** Only a rule that ages has a future worth drawing. */
  private readonly future = computed(() => {
    const [line] = this.result().lines;
    if (this.rule().goal !== 'ages' || !line) return undefined;
    return {
      title: line.listing.title,
      prices: priceOverTime(this.rule(), line.listing, this.market(), {
        now: this.now,
        weeks: WEEKS,
      }),
    };
  });
  protected readonly chart = computed(() => {
    const future = this.future();
    return (
      future && {
        label: this.texts.text('{item}, week by week', { item: future.title }),
        categories: future.prices.map(({ week }) => `${week}`),
        series: [
          {
            name: this.texts.text('Price'),
            values: future.prices.map(({ amount }) => amount),
          },
        ],
      }
    );
  });
  protected readonly format = {
    style: 'currency',
    currency: this.currency,
    maximumFractionDigits: 0,
  } as const;

  protected money(amount: number) {
    return { amount, currency: this.currency };
  }
}

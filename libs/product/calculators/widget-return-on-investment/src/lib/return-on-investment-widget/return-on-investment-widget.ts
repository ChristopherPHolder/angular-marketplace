import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { injectCalculation } from '@marketplace/product/calculators/data-access';
import { NumberQuestions } from '@marketplace/product/calculators/ui';
import {
  addUp,
  payBack,
  questionsFor,
  yearlyAmounts,
} from '@marketplace/product/calculators/util';
import { RETURN_ON_INVESTMENT } from '../return-on-investment-options';

/** After how many years something has earned its price, and what comes after that. */
@Component({
  selector: 'product-return-on-investment-widget',
  imports: [
    AmountPipe,
    Frame,
    LineChart,
    NumberQuestions,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './return-on-investment-widget.html',
  styleUrl: './return-on-investment-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ReturnOnInvestmentWidget {
  private readonly texts = inject(Texts);
  protected readonly options = RETURN_ON_INVESTMENT.read(
    injectWidget().options,
  );
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.earned().length > 0,
  );
  protected readonly sums = injectCalculation(
    this.listing,
    () => this.options.asks,
  );

  protected readonly asks = computed(() =>
    questionsFor(
      this.options.asks,
      [...this.options.earns, ...this.options.costs],
      this.sums.known,
    ),
  );

  private readonly earned = computed(() =>
    yearlyAmounts(this.options.earns, this.sums.answers(), this.sums.known),
  );
  private readonly spent = computed(() =>
    yearlyAmounts(this.options.costs, this.sums.answers(), this.sums.known),
  );
  protected readonly yearly = computed(() =>
    Math.round(addUp(this.earned()) - addUp(this.spent())),
  );
  protected readonly once = computed(
    () =>
      (this.listing.listing()?.price.amount ?? 0) +
      (this.sums.known(this.options.onceField) ?? this.options.once),
  );
  private readonly result = computed(() =>
    payBack({
      once: this.once(),
      yearly: this.yearly(),
      years: this.options.years,
      lessEachYear: this.options.lessEachYear,
    }),
  );
  protected readonly atTheEnd = computed(() =>
    Math.round(this.result().balance.at(-1) ?? 0),
  );

  /** In half years, as nobody knows it better than that. */
  protected readonly answer = computed(() => {
    const { after } = this.result();
    if (after === undefined) {
      return this.texts.text('Not paid off within {years} years', {
        years: this.options.years,
      });
    }
    if (after <= 1) return this.texts.text('Paid off within a year');
    return this.texts.text('Paid off after about {years} years', {
      years: this.texts.number(Math.round(after * 2) / 2),
    });
  });

  protected readonly categories = computed(() =>
    this.result().balance.map((_, year) => String(year)),
  );
  protected readonly series = computed(() => [
    {
      name: this.texts.text('Earned minus paid'),
      values: this.result().balance.map(Math.round),
    },
  ]);
  protected readonly targets = [
    { name: this.texts.text('Paid off'), value: 0 },
  ];
  protected readonly money = computed(() => ({
    style: 'currency' as const,
    currency: this.listing.listing()?.price.currency,
    maximumFractionDigits: 0,
  }));
}

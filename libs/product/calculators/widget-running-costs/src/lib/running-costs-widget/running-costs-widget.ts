import { Component, computed, inject, linkedSignal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { injectCalculation } from '@marketplace/product/calculators/data-access';
import { NumberQuestions } from '@marketplace/product/calculators/ui';
import {
  RUNNING_COSTS,
  addUp,
  addUpUsual,
  questionsFor,
  yearlyAmounts,
} from '@marketplace/product/calculators/util';

/** Less than this is no difference anybody would notice. */
const WORTH_SAYING = 0.03;

/** What something costs in a year of somebody’s life, and what most of it is for. */
@Component({
  selector: 'product-running-costs-widget',
  imports: [
    AmountPipe,
    Frame,
    MarketLink,
    NumberQuestions,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './running-costs-widget.html',
  styleUrl: './running-costs-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class RunningCostsWidget {
  private readonly texts = inject(Texts);
  protected readonly options = RUNNING_COSTS.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.amounts().length > 0,
  );
  protected readonly sums = injectCalculation(
    this.listing,
    () => this.options.asks,
  );

  protected readonly asks = computed(() =>
    questionsFor(this.options.asks, this.options.costs, this.sums.known),
  );

  protected readonly period = linkedSignal<string>(() => this.options.period);
  protected readonly periods = [
    { value: 'year', label: 'A year' },
    { value: 'month', label: 'A month' },
  ];
  private readonly parts = computed(() => (this.period() === 'month' ? 12 : 1));

  private readonly amounts = computed(() =>
    yearlyAmounts(this.options.costs, this.sums.answers(), this.sums.known),
  );
  protected readonly total = computed(() =>
    Math.round(addUp(this.amounts()) / this.parts()),
  );
  /** The largest first, as that is where somebody could save. */
  protected readonly costs = computed(() => {
    const largest = Math.max(...this.amounts().map(({ amount }) => amount), 1);
    return this.amounts()
      .map(({ name, amount }) => ({
        name,
        amount: Math.round(amount / this.parts()),
        percent: (amount / largest) * 100,
      }))
      .sort((one, other) => other.percent - one.percent);
  });
  protected readonly comparison = computed(() => {
    const usual = addUpUsual(this.amounts());
    const more = addUp(this.amounts()) - usual;
    if (Math.abs(more) < usual * WORTH_SAYING || !more) return '';
    const amount = this.texts.amount(
      Math.round(Math.abs(more) / this.parts()),
      'money',
    );
    return more < 0
      ? this.texts.text('{amount} less than usual', { amount })
      : this.texts.text('{amount} more than usual', { amount });
  });
}

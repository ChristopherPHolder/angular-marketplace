import {
  Component,
  ElementRef,
  computed,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { StackedBarChart } from '@marketplace/core/charts/ui';
import { placementsIn } from '@marketplace/core/configuration/util';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { Slider } from '@marketplace/design-system/slider';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { injectListingOfPage } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { injectCalculation } from '@marketplace/product/calculators/data-access';
import { NumberQuestions } from '@marketplace/product/calculators/ui';
import {
  RUNNING_COSTS,
  questionsFor,
  yearlyAmounts,
} from '@marketplace/product/calculators/util';
import { overTheYears } from '../over-the-years';

/**
 * What a listing costs from the day somebody buys it until they sell it again. It
 * counts what `running-costs` counts on the listing, so both always agree.
 */
@Component({
  selector: 'product-cost-calculator-page',
  imports: [
    AmountPipe,
    Button,
    Frame,
    Link,
    MarketLink,
    NumberQuestions,
    PageLayout,
    Slider,
    Slot,
    StackedBarChart,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './cost-calculator-page.html',
  styleUrl: './cost-calculator-page.scss',
})
export class CostCalculatorPage {
  private readonly texts = inject(Texts);
  private readonly printer = inject(DocumentPrinter);
  private readonly result = viewChild<ElementRef<HTMLElement>>('result');

  protected readonly listing = injectListingOfPage(
    () => this.amounts().length > 0,
  );
  protected readonly options = computed(() => {
    const placed = placementsIn(this.listing.kind()?.slots ?? {}).find(
      ({ widget }) => widget === 'product/calculators/running-costs',
    );
    return RUNNING_COSTS.read(placed?.options ?? {});
  });
  protected readonly sums = injectCalculation(
    this.listing,
    () => this.options().asks,
  );

  protected readonly asks = computed(() =>
    questionsFor(this.options().asks, this.options().costs, this.sums.known),
  );
  private readonly amounts = computed(() =>
    yearlyAmounts(this.options().costs, this.sums.answers(), this.sums.known),
  );

  protected readonly years = signal(5);
  protected readonly loses = linkedSignal(() => this.options().losesEachYear);
  protected readonly inYears = (years: number) =>
    years === 1
      ? this.texts.text('1 year')
      : this.texts.text('{count} years', { count: years });
  protected readonly inPercent = (value: number) =>
    this.texts.amount(value, '%');

  protected readonly title = computed(() => {
    const listing = this.listing.listing();
    return listing && LISTING_KIND.titleOf(listing);
  });
  private readonly price = computed(
    () => this.listing.listing()?.price.amount ?? 0,
  );
  private readonly over = computed(() =>
    overTheYears({
      price: this.price(),
      yearly: this.amounts(),
      years: this.years(),
      losesEachYear: this.loses(),
    }),
  );
  protected readonly figures = computed(() => {
    const { total, worth } = this.over();
    return {
      total: Math.round(total),
      month: Math.round(total / this.years() / 12),
      worth: Math.round(worth),
    };
  });
  /** What it is made of, for all the years together. */
  protected readonly parts = computed(() =>
    [
      { name: 'Loss of value', amount: this.price() - this.over().worth },
      ...this.amounts().map(({ name, amount }) => ({
        name,
        amount: amount * this.years(),
      })),
    ]
      .map((part) => ({ ...part, amount: Math.round(part.amount) }))
      .filter(({ amount }) => amount > 0),
  );

  protected readonly categories = computed(() =>
    this.over().losses.map((_, year) => String(year + 1)),
  );
  protected readonly series = computed(() =>
    [
      { name: 'Loss of value', values: this.over().losses },
      ...this.amounts().map(({ name, amount }) => ({
        name,
        values: this.over().losses.map(() => amount),
      })),
    ].map(({ name, values }) => ({
      name: this.texts.text(name),
      values: values.map(Math.round),
    })),
  );
  protected readonly money = computed(() => ({
    style: 'currency' as const,
    currency: this.listing.listing()?.price.currency,
    maximumFractionDigits: 0,
  }));

  constructor() {
    describePage(() => ({
      title: this.texts.text('What it costs over the years'),
    }));
  }

  protected print(): void {
    const result = this.result();
    if (result) this.printer.print(result.nativeElement, this.title() ?? '');
  }
}

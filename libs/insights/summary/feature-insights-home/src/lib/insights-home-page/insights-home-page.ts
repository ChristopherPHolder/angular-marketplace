import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  BreakdownTable,
  Change,
  MetricTile,
  NumberChart,
} from '@marketplace/core/reporting/ui';
import {
  DateRange,
  MetricName,
  compareWith,
  metricDefinition,
  metricFormat,
  rangeOf,
  toDay,
} from '@marketplace/core/reporting/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { SummaryStore } from '@marketplace/insights/summary/data-access';
import { biggestChanges } from '../biggest-changes';

const PERIODS = [7, 30, 90] as const;
type Days = (typeof PERIODS)[number];

/** What a seller asks first, and the page that says more. */
const FIGURES = {
  revenue: 'insights/revenue',
  orders: 'insights/conversion',
  visitors: 'insights/traffic',
  favorites: 'insights/engagement',
} as const satisfies Partial<Record<MetricName, string>>;

const STORIES = {
  up: 'You earned {amount}, {share} more than in the same time before.',
  down: 'You earned {amount}, {share} less than in the same time before.',
  first: 'You earned {amount}.',
  same: 'You earned {amount}, as much as in the same time before.',
};

/** How the shop did, next to the same time before, and what changed most. */
@Component({
  selector: 'insights-insights-home-page',
  imports: [
    AmountPipe,
    BreakdownTable,
    Change,
    MarketLink,
    MetricTile,
    NumberChart,
    NumberPipe,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './insights-home-page.html',
  styleUrl: './insights-home-page.scss',
})
export class InsightsHomePage {
  private readonly store = inject(SummaryStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly periods = PERIODS;
  protected readonly address = injectAddressValues(() => ({ days: 30 }));
  protected readonly days = computed(
    (): Days => PERIODS.find((one) => one === this.address.values().days) ?? 30,
  );
  private readonly range = computed(
    (): DateRange => rangeOf(`last-${this.days()}-days`, toDay(new Date())),
  );

  protected readonly percent: Intl.NumberFormatOptions = {
    style: 'percent',
    maximumFractionDigits: 1,
  };
  protected readonly money = metricFormat('money', this.currency);
  protected readonly figures = (
    Object.keys(FIGURES) as (keyof typeof FIGURES)[]
  ).map((name) => {
    const source = this.store.report(name, this.range);
    return {
      ...this.describe(name),
      path: FIGURES[name],
      source,
      report: computed(() => (source.hasValue() ? source.value() : undefined)),
      hasFailed: computed(() => Boolean(source.error())),
    };
  });
  protected readonly chartMetrics = [
    { name: 'revenue', label: 'Revenue', unit: 'money' },
  ];

  protected readonly revenue = this.figures[0].report;
  private readonly change = computed(() => {
    const { value = 0, before = 0 } = this.revenue() ?? {};
    return compareWith(value, before);
  });
  protected readonly share = computed(() => Math.abs(this.change().share ?? 0));
  protected readonly story = computed(() => {
    const { share, direction } = this.change();
    return STORIES[share === undefined ? 'first' : direction];
  });

  protected readonly byListing = this.store.parts(
    'revenue',
    'listing',
    this.range,
  );
  private readonly bySource = this.store.parts('views', 'source', this.range);
  protected readonly best = computed(() =>
    partsOf(this.byListing)
      .toSorted((one, other) => other.value - one.value)
      .slice(0, 5),
  );
  protected readonly changes = computed(() =>
    biggestChanges(
      [
        { metric: 'revenue', parts: partsOf(this.byListing) },
        { metric: 'views', parts: partsOf(this.bySource) },
      ],
      5,
    ).map(({ metric, part }) => {
      const { label: name, format } = this.describe(metric);
      return { ...part, metric, name, format };
    }),
  );

  constructor() {
    describePage(() => ({
      title: 'How your shop is doing',
      description: 'How your shop did, and what changed most.',
      isPrivate: true,
    }));
  }

  private describe(name: MetricName) {
    const { label, unit = 'number' } = metricDefinition(name);
    return { name, label, format: metricFormat(unit, this.currency) };
  }
}

const partsOf = (found: ReturnType<SummaryStore['parts']>) =>
  found.hasValue() ? (found.value() ?? []) : [];

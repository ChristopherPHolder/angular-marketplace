import { Service, Signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { ReportScope, Reports } from '@marketplace/core/reporting/data-access';
import {
  ComparedWith,
  DateRange,
  MetricName,
  ReportDescription,
  countDays,
  metricDefinition,
  metricFormat,
  rangeOf,
  toDay,
} from '@marketplace/core/reporting/util';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** The server doesn't count further. */
const MOST_DAYS = 731;

/** What the other numbers are called. */
export const COMPARISONS: Readonly<Record<ComparedWith, string>> = {
  before: 'The days before',
  'last-year': 'The same days last year',
  similar: 'Shops like yours',
};

interface Question {
  readonly from?: string;
  readonly to?: string;
  readonly against?: string;
  readonly number?: string;
  readonly by?: string;
}

/**
 * The report somebody looks at: its description, what they asked and the
 * answers. What they asked is in the address, so they can send it to others.
 */
@Service({ autoProvided: false })
export class OpenReport {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly reports = inject(Reports);
  private readonly permissions = inject(Permissions);
  private readonly currency = inject(MarketStore).configuration().currency;
  private readonly query: Signal<ParamMap> = toSignal(
    this.route.queryParamMap,
    { requireSync: true },
  );
  private readonly params: Signal<ParamMap> = toSignal(this.route.paramMap, {
    requireSync: true,
  });

  readonly description: ReportDescription = this.route.snapshot.data['report'];
  readonly today = toDay(new Date());
  /** What the report is about, unless it is about everything. */
  readonly id = computed(() => this.params().get('id') ?? '');

  readonly range = computed((): DateRange => {
    const [from, to] = ['from', 'to'].map((name) => this.query().get(name));
    const usual = rangeOf(
      this.description.looksAhead ? 'next-6-weeks' : 'last-30-days',
      this.today,
    );
    if (!from || !to || !DAY.test(from) || !DAY.test(to)) return usual;
    const days = countDays({ from, to });
    return days > 0 && days <= MOST_DAYS ? { from, to } : usual;
  });
  /** What this report can be compared with, the usual first. */
  readonly comparisons: readonly ComparedWith[] =
    this.description.comparedWith === 'similar'
      ? ['similar', 'before', 'last-year']
      : ['before', 'last-year'];
  readonly against = computed((): ComparedWith => {
    const asked = this.query().get('against');
    return (
      this.comparisons.find((one) => one === asked) ??
      this.description.comparedWith ??
      'before'
    );
  });

  private readonly scope = computed((): ReportScope => {
    const { page, scope } = this.description;
    return {
      module: page.split('/').slice(0, 2).join('/'),
      against: this.against(),
      ...(scope ? { [scope]: this.id() } : {}),
    };
  });

  readonly figures = this.description.metrics.map((name) => {
    const definition = metricDefinition(name);
    const report = this.reports.metric(name, this.range, this.scope);
    return {
      name,
      ...definition,
      format: metricFormat(definition.unit ?? 'number', this.currency),
      report: computed(() => (report.hasValue() ? report.value() : undefined)),
      hasFailed: computed(() => Boolean(report.error())),
      reload: () => report.reload(),
    };
  });
  /** The number the chart shows. */
  readonly chosen = computed(() => this.figureOf(this.query().get('number')));

  readonly splits = this.description.splits ?? [];
  readonly split = computed(
    () =>
      this.splits.find(({ name }) => name === this.query().get('by')) ??
      this.splits.at(0),
  );
  /** Some ways to split only make sense for one number. */
  readonly splitFigure = computed(() =>
    this.figureOf(this.split()?.metric ?? this.chosen().name),
  );
  readonly parts = this.reports.breakdown(
    () => this.splitFigure().name,
    () => this.split()?.name,
    this.range,
    this.scope,
  );
  /** Where a part leads, if this person can go there. */
  readonly partLink = computed(() => {
    const { link, permission } = this.split() ?? {};
    return permission && !this.permissions.can(permission) ? undefined : link;
  });

  /** The name of the one thing it is about. */
  readonly about = computed(() =>
    this.figures.map(({ report }) => report()?.about).find(Boolean),
  );

  ask(question: Question): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: question,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  reload(): void {
    for (const { reload } of this.figures) reload();
    this.parts.reload();
  }

  private figureOf(name: MetricName | string | null) {
    return (
      this.figures.find((figure) => figure.name === name) ?? this.figures[0]
    );
  }
}

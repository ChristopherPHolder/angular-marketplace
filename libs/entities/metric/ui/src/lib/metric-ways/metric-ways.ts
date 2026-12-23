import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Metric } from '@marketplace/entities/metric/model';

import { MetricMonth } from '../metric-month/metric-month';
import { MetricTimeline } from '../metric-timeline/metric-timeline';
import { MetricComparison } from '../metric-comparison/metric-comparison';
import { MetricBreakdown } from '../metric-breakdown/metric-breakdown';
import { MetricFigures } from '../metric-figures/metric-figures';
import { MetricListSheet } from '../metric-list-sheet/metric-list-sheet';
import { MetricBulk } from '../metric-bulk/metric-bulk';

/** The numbers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-metric-ways',
  imports: [
    MetricBreakdown,
    MetricBulk,
    MetricComparison,
    MetricFigures,
    MetricListSheet,
    MetricMonth,
    MetricTimeline,
    TextPipe,
  ],
  templateUrl: './metric-ways.html',
  styleUrl: './metric-ways.scss',
})
export class MetricWays {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('list');
}

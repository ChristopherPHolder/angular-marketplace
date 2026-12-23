import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Metric } from '@marketplace/entities/metric/model';

import { MetricDetailPanel } from '../metric-detail-panel/metric-detail-panel';
import { MetricPrintSheet } from '../metric-print-sheet/metric-print-sheet';
import { MetricQuickEdit } from '../metric-quick-edit/metric-quick-edit';
import { MetricActivity } from '../metric-activity/metric-activity';

/** More ways to look at one number. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-metric-inspector',
  imports: [
    MetricActivity,
    MetricDetailPanel,
    MetricPrintSheet,
    MetricQuickEdit,
    TextPipe,
  ],
  templateUrl: './metric-inspector.html',
  styleUrl: './metric-inspector.scss',
})
export class MetricInspector {
  readonly metric = input.required<Metric>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Metric>>();

  protected readonly way = signal('');
}

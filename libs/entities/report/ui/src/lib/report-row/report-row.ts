import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
  reportOption,
} from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportLabel } from '../report-label/report-label';
import { ReportTitlePipe } from '../report-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-report-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ReportLabel,
    ReportTitlePipe,
    TextPipe,
  ],
  templateUrl: './report-row.html',
  styleUrl: './report-row.scss',
})
export class ReportRow {
  readonly report = input.required<Report>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly topicOption = computed(() =>
    reportOption(REPORT_TOPIC_OPTIONS, this.report().topic),
  );
  protected readonly scheduleOption = computed(() =>
    reportOption(REPORT_SCHEDULE_OPTIONS, this.report().schedule),
  );
}

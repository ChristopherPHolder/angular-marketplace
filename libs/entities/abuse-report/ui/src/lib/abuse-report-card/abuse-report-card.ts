import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  abuseReportOption,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbuseReportHighlight } from '../abuse-report-highlight/abuse-report-highlight';

/** Report for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-abuse-report-card',
  imports: [
    AbuseReportHighlight,
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './abuse-report-card.html',
  styleUrl: './abuse-report-card.scss',
})
export class AbuseReportCard {
  readonly abuseReport = input.required<AbuseReport>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    abuseReportTitle(this.abuseReport()),
  );
  protected readonly status = computed(() =>
    abuseReportOption(ABUSE_REPORT_STATUSES, this.abuseReport().status),
  );
}

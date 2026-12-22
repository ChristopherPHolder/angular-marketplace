import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ABUSE_REPORT_REASON_OPTIONS,
  AbuseReport,
  abuseReportOption,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-abuse-report-tile',
  imports: [Badge, CardLink, Icon, MarketLink, TextPipe],
  templateUrl: './abuse-report-tile.html',
  styleUrl: './abuse-report-tile.scss',
})
export class AbuseReportTile {
  readonly abuseReport = input.required<AbuseReport>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    abuseReportTitle(this.abuseReport()),
  );
  protected readonly reasonOption = computed(() =>
    abuseReportOption(ABUSE_REPORT_REASON_OPTIONS, this.abuseReport().reason),
  );
}

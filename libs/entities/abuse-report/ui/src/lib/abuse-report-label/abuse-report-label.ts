import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  AbuseReport,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-abuse-report-label',
  imports: [Icon, MarketLink],
  templateUrl: './abuse-report-label.html',
  styleUrl: './abuse-report-label.scss',
})
export class AbuseReportLabel {
  readonly abuseReport = input.required<AbuseReport>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    abuseReportTitle(this.abuseReport()),
  );
}

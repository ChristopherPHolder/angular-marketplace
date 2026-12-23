import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  REPORT_TOPIC_OPTIONS,
  Report,
  reportOption,
} from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportTitlePipe } from '../report-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-report-tile',
  imports: [Badge, CardLink, Icon, MarketLink, ReportTitlePipe, TextPipe],
  templateUrl: './report-tile.html',
  styleUrl: './report-tile.scss',
})
export class ReportTile {
  readonly report = input.required<Report>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly topicOption = computed(() =>
    reportOption(REPORT_TOPIC_OPTIONS, this.report().topic),
  );
}

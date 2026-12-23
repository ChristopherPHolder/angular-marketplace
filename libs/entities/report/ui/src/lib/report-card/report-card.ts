import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Report } from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportHighlight } from '../report-highlight/report-highlight';
import { ReportLabel } from '../report-label/report-label';
import { ReportTitlePipe } from '../report-title-pipe';

/** Report for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-report-card',
  imports: [
    Card,
    CardLink,
    Icon,
    MarketLink,
    ReportHighlight,
    ReportLabel,
    ReportTitlePipe,
  ],
  templateUrl: './report-card.html',
  styleUrl: './report-card.scss',
})
export class ReportCard {
  readonly report = input.required<Report>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';
import { GuideLabel, GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { UpcomingEventsOptions } from '../upcoming-events-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'discovery-upcoming-events-table',
  imports: [
    ChoicePipe,
    DatePipe,
    GuideLabel,
    GuideTitlePipe,
    Link,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './upcoming-events-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class UpcomingEventsTable {
  readonly options = input.required<UpcomingEventsOptions>();
  readonly guides = input.required<readonly Guide[]>();

  protected readonly kindOptions = GUIDE_KIND_OPTIONS;
}

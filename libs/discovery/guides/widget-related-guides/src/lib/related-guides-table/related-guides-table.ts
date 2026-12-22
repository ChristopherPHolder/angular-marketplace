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
import { RelatedGuidesOptions } from '../related-guides-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'discovery-related-guides-table',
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
  templateUrl: './related-guides-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class RelatedGuidesTable {
  readonly options = input.required<RelatedGuidesOptions>();
  readonly guides = input.required<readonly Guide[]>();

  protected readonly kindOptions = GUIDE_KIND_OPTIONS;
}

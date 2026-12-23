import { Component, input, model } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { CourseProgressLabel } from '@marketplace/entities/course-progress/ui';
import { MyCertificatesPageItem } from '../my-certificates-page-item/my-certificates-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'learning-my-certificates-page-table',
  imports: [
    CourseProgressLabel,
    DatePipe,
    MyCertificatesPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './my-certificates-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class MyCertificatesPageTable {
  readonly items = input.required<readonly CourseProgress[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}

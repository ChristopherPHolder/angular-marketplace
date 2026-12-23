import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  COURSE_LEVEL_OPTIONS,
  Course,
} from '@marketplace/entities/course/model';
import { CourseLabel } from '@marketplace/entities/course/ui';
import { LearningPathsPageItem } from '../learning-paths-page-item/learning-paths-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'learning-learning-paths-page-table',
  imports: [
    ChoicePipe,
    CourseLabel,
    DatePipe,
    LearningPathsPageItem,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './learning-paths-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class LearningPathsPageTable {
  readonly items = input.required<readonly Course[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly levelOptions = COURSE_LEVEL_OPTIONS;
}

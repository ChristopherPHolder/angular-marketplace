import { Component, computed, input, output } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SortHeader,
  Table,
  TableContainer,
  TableSort,
} from '@marketplace/design-system/table';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
} from '@marketplace/entities/question/model';
import { AllQuestionsPageItem } from '../all-questions-page-item/all-questions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'listing-all-questions-page-table',
  imports: [
    AllQuestionsPageItem,
    Badge,
    DatePipe,
    NumberPipe,
    SortHeader,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './all-questions-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class AllQuestionsPageTable {
  readonly items = input.required<readonly Question[]>();
  /** `total` for the lowest first, `-total` for the highest. */
  readonly sort = input('');
  readonly sortChange = output<string>();

  protected readonly tableSort = computed(
    (): TableSort => ({
      column: this.sort().replace('-', ''),
      direction: this.sort().startsWith('-') ? 'descending' : 'ascending',
    }),
  );

  protected statusOf(question: Question) {
    return questionOption(QUESTION_STATUSES, question.status);
  }

  protected sortBy(sort: TableSort | undefined): void {
    this.sortChange.emit(
      sort ? `${sort.direction === 'descending' ? '-' : ''}${sort.column}` : '',
    );
  }
}

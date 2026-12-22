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
import { Question } from '@marketplace/entities/question/model';
import { QuestionLabel } from '@marketplace/entities/question/ui';
import { AllQuestionsPageItem } from '../all-questions-page-item/all-questions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'listing-all-questions-page-table',
  imports: [
    AllQuestionsPageItem,
    DatePipe,
    NumberPipe,
    QuestionLabel,
    SortHeader,
    SortedBy,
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
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}

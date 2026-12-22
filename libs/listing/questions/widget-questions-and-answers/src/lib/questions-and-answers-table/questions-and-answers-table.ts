import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Question } from '@marketplace/entities/question/model';
import {
  QuestionLabel,
  QuestionTitlePipe,
} from '@marketplace/entities/question/ui';
import { QuestionsAndAnswersOptions } from '../questions-and-answers-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'listing-questions-and-answers-table',
  imports: [
    DatePipe,
    NumberPipe,
    QuestionLabel,
    QuestionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './questions-and-answers-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class QuestionsAndAnswersTable {
  readonly options = input.required<QuestionsAndAnswersOptions>();
  readonly questions = input.required<readonly Question[]>();
}

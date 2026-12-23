import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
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
import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';
import { FormAnswerLabel } from '@marketplace/entities/form-answer/ui';
import { FormAnswersPageItem } from '../form-answers-page-item/form-answers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'content-form-answers-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    FormAnswerLabel,
    FormAnswersPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './form-answers-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class FormAnswersPageTable {
  readonly items = input.required<readonly FormAnswer[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly placeOptions = FORM_ANSWER_PLACE_OPTIONS;
}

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
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';
import { ConversationLabel } from '@marketplace/entities/conversation/ui';
import { NegotiationsPageItem } from '../negotiations-page-item/negotiations-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'quoting-negotiations-page-table',
  imports: [
    ChoicePipe,
    ConversationLabel,
    DatePipe,
    NegotiationsPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './negotiations-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class NegotiationsPageTable {
  readonly items = input.required<readonly Conversation[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CONVERSATION_KIND_OPTIONS;
}

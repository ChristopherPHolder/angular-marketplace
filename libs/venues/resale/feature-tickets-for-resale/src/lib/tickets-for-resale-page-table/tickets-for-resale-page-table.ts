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
  TICKET_CHANNEL_OPTIONS,
  Ticket,
} from '@marketplace/entities/ticket/model';
import { TicketLabel } from '@marketplace/entities/ticket/ui';
import { TicketsForResalePageItem } from '../tickets-for-resale-page-item/tickets-for-resale-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'venues-tickets-for-resale-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    TicketLabel,
    TicketsForResalePageItem,
  ],
  templateUrl: './tickets-for-resale-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class TicketsForResalePageTable {
  readonly items = input.required<readonly Ticket[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly channelOptions = TICKET_CHANNEL_OPTIONS;
}

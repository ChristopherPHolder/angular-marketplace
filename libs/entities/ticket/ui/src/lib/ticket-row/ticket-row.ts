import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  TICKET_CHANNEL_OPTIONS,
  Ticket,
  ticketOption,
} from '@marketplace/entities/ticket/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TicketLabel } from '../ticket-label/ticket-label';
import { TicketTitlePipe } from '../ticket-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-ticket-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    TextPipe,
    TicketLabel,
    TicketTitlePipe,
  ],
  templateUrl: './ticket-row.html',
  styleUrl: './ticket-row.scss',
})
export class TicketRow {
  readonly ticket = input.required<Ticket>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly channelOption = computed(() =>
    ticketOption(TICKET_CHANNEL_OPTIONS, this.ticket().channel),
  );
}

import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Ticket } from '@marketplace/entities/ticket/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TicketHighlight } from '../ticket-highlight/ticket-highlight';
import { TicketLabel } from '../ticket-label/ticket-label';
import { TicketTitlePipe } from '../ticket-title-pipe';

/** Ticket for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-ticket-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    TicketHighlight,
    TicketLabel,
    TicketTitlePipe,
  ],
  templateUrl: './ticket-card.html',
  styleUrl: './ticket-card.scss',
})
export class TicketCard {
  readonly ticket = input.required<Ticket>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

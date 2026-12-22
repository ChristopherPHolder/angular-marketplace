import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Client } from '@marketplace/entities/client/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientHighlight } from '../client-highlight/client-highlight';
import { ClientLabel } from '../client-label/client-label';
import { ClientTitlePipe } from '../client-title-pipe';

/** Client for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-client-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    ClientHighlight,
    ClientLabel,
    ClientTitlePipe,
    DatePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './client-card.html',
  styleUrl: './client-card.scss',
})
export class ClientCard {
  readonly client = input.required<Client>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

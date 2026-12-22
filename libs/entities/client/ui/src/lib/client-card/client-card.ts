import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import {
  CLIENT_STATUSES,
  Client,
  clientOption,
  clientTitle,
} from '@marketplace/entities/client/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientHighlight } from '../client-highlight/client-highlight';

/** Client for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-client-card',
  imports: [
    Avatar,
    Badge,
    Card,
    CardLink,
    ClientHighlight,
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

  protected readonly title = computed(() => clientTitle(this.client()));
  protected readonly status = computed(() =>
    clientOption(CLIENT_STATUSES, this.client().status),
  );
}

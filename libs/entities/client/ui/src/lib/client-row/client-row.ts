import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
  clientOption,
} from '@marketplace/entities/client/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientLabel } from '../client-label/client-label';
import { ClientTitlePipe } from '../client-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-client-row',
  imports: [
    Avatar,
    Badge,
    CardLink,
    ClientLabel,
    ClientTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-row.html',
  styleUrl: './client-row.scss',
})
export class ClientRow {
  readonly client = input.required<Client>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly packageOption = computed(() =>
    clientOption(CLIENT_PACKAGE_OPTIONS, this.client().package),
  );
}

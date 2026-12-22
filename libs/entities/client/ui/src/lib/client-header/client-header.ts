import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
  clientOption,
} from '@marketplace/entities/client/model';

import { ClientHighlight } from '../client-highlight/client-highlight';
import { ClientLabel } from '../client-label/client-label';
import { ClientTitlePipe } from '../client-title-pipe';

/** The top of a page about one client. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-client-header',
  imports: [
    Avatar,
    Badge,
    ClientHighlight,
    ClientLabel,
    ClientTitlePipe,
    DatePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-header.html',
  styleUrl: './client-header.scss',
})
export class ClientHeader {
  readonly client = input.required<Client>();

  protected readonly packageOption = computed(() =>
    clientOption(CLIENT_PACKAGE_OPTIONS, this.client().package),
  );
}

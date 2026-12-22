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
  CLIENT_STATUSES,
  Client,
  clientOption,
  clientTitle,
} from '@marketplace/entities/client/model';

import { ClientHighlight } from '../client-highlight/client-highlight';

/** The top of a page about one client. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-client-header',
  imports: [Avatar, Badge, ClientHighlight, DatePipe, NumberPipe, TextPipe],
  templateUrl: './client-header.html',
  styleUrl: './client-header.scss',
})
export class ClientHeader {
  readonly client = input.required<Client>();

  protected readonly title = computed(() => clientTitle(this.client()));
  protected readonly status = computed(() =>
    clientOption(CLIENT_STATUSES, this.client().status),
  );
  protected readonly packageOption = computed(() =>
    clientOption(CLIENT_PACKAGE_OPTIONS, this.client().package),
  );
}

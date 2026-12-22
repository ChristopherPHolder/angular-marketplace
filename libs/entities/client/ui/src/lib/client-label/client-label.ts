import { Component, computed, input } from '@angular/core';

import { Avatar } from '@marketplace/design-system/avatar';
import { Client, clientTitle } from '@marketplace/entities/client/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small picture. */
@Component({
  selector: 'entity-client-label',
  imports: [Avatar, MarketLink],
  templateUrl: './client-label.html',
  styleUrl: './client-label.scss',
})
export class ClientLabel {
  readonly client = input.required<Client>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => clientTitle(this.client()));
}

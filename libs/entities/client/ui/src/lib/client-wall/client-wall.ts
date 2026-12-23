import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** The clients by their logo, large enough to recognise. */
@Component({
  selector: 'entity-client-wall',
  imports: [ClientTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './client-wall.html',
  styleUrl: './client-wall.scss',
})
export class ClientWall {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.clients().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.clients().length - this.pictured().length,
  );
}

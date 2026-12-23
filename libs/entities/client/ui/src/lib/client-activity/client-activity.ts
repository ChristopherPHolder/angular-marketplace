import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';

import { ClientTitlePipe } from '../client-title-pipe';

/** What happened to one client and what is still ahead, from its dates. */
@Component({
  selector: 'entity-client-activity',
  imports: [ClientTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './client-activity.html',
  styleUrl: './client-activity.scss',
})
export class ClientActivity {
  readonly client = input.required<Client>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Client since', at: this.client().signedAt },
      { label: 'Renews', at: this.client().renewsAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}

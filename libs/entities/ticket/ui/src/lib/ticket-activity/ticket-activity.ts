import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Ticket } from '@marketplace/entities/ticket/model';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** What happened to one ticket and what is still ahead, from its dates. */
@Component({
  selector: 'entity-ticket-activity',
  imports: [DatePipe, NumberPipe, TextPipe, TicketTitlePipe],
  templateUrl: './ticket-activity.html',
  styleUrl: './ticket-activity.scss',
})
export class TicketActivity {
  readonly ticket = input.required<Ticket>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Bought', at: this.ticket().bookedAt },
      { label: 'Held until', at: this.ticket().reservedUntil },
      { label: 'Came in', at: this.ticket().enteredAt },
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

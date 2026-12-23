import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalTitlePipe } from '../rental-title-pipe';

/** What happened to one rental and what is still ahead, from its dates. */
@Component({
  selector: 'entity-rental-activity',
  imports: [DatePipe, NumberPipe, RentalTitlePipe, TextPipe],
  templateUrl: './rental-activity.html',
  styleUrl: './rental-activity.scss',
})
export class RentalActivity {
  readonly rental = input.required<Rental>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'From', at: this.rental().from },
      { label: 'Until', at: this.rental().until },
      { label: 'Returned', at: this.rental().returnedAt },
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

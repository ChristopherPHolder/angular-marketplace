import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalTitlePipe } from '../rental-title-pipe';

/** Rentals in the order of returned, month by month. */
@Component({
  selector: 'entity-rental-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RentalTitlePipe,
    TextPipe,
  ],
  templateUrl: './rental-timeline.html',
  styleUrl: './rental-timeline.scss',
})
export class RentalTimeline {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.rentals()
      .filter((one) => one.returnedAt)
      .sort((a, b) => (a.returnedAt ?? '').localeCompare(b.returnedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Rental[]>();
    for (const one of dated) {
      const month = (one.returnedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}

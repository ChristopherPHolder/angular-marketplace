import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { RENTAL_STATUSES, Rental } from '@marketplace/entities/rental/model';

/** How many rentals there are of each kind and what they add up to. */
@Component({
  selector: 'entity-rental-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './rental-breakdown.html',
  styleUrl: './rental-breakdown.scss',
})
export class RentalBreakdown {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      RENTAL_STATUSES;
    const all = this.rentals();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.rentals().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}

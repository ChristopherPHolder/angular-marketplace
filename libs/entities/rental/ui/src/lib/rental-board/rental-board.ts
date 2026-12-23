import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { RENTAL_STATUSES, Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalTitlePipe } from '../rental-title-pipe';

/** Rentals in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-rental-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RentalTitlePipe,
    TextPipe,
  ],
  templateUrl: './rental-board.html',
  styleUrl: './rental-board.scss',
})
export class RentalBoard {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    RENTAL_STATUSES.map((status) => {
      const all = this.rentals().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.rentals().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}

import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalTitlePipe } from '../rental-title-pipe';

/** All rentals as one table for paper, with sums below. */
@Component({
  selector: 'entity-rental-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, RentalTitlePipe, TextPipe],
  templateUrl: './rental-list-sheet.html',
  styleUrl: './rental-list-sheet.scss',
})
export class RentalListSheet {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.rentals();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      deposit: all.reduce(
        (total, one) => total + (one.deposit?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.rentals().find((one) => one.price)?.price?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}

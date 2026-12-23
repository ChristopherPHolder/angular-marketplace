import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Ticket } from '@marketplace/entities/ticket/model';

/** The numbers of all tickets together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-ticket-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './ticket-figures.html',
  styleUrl: './ticket-figures.scss',
})
export class TicketFigures {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.tickets().map((one) => one.price?.amount),
      this.tickets().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly askingPrice = computed(() =>
    this.figure(
      this.tickets().map((one) => one.askingPrice?.amount),
      this.tickets().find((one) => one.askingPrice)?.askingPrice?.currency,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}

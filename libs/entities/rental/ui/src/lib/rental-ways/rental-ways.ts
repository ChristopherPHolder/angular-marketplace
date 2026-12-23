import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalBoard } from '../rental-board/rental-board';
import { RentalMonth } from '../rental-month/rental-month';
import { RentalTimeline } from '../rental-timeline/rental-timeline';
import { RentalComparison } from '../rental-comparison/rental-comparison';
import { RentalBreakdown } from '../rental-breakdown/rental-breakdown';
import { RentalFigures } from '../rental-figures/rental-figures';
import { RentalListSheet } from '../rental-list-sheet/rental-list-sheet';
import { RentalBulk } from '../rental-bulk/rental-bulk';

/** The rentals of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-rental-ways',
  imports: [
    RentalBoard,
    RentalBreakdown,
    RentalBulk,
    RentalComparison,
    RentalFigures,
    RentalListSheet,
    RentalMonth,
    RentalTimeline,
    TextPipe,
  ],
  templateUrl: './rental-ways.html',
  styleUrl: './rental-ways.scss',
})
export class RentalWays {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Rental['status'];
  }>();

  protected readonly way = signal('list');
}

import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Payout } from '@marketplace/entities/payout/model';

import { PayoutBoard } from '../payout-board/payout-board';
import { PayoutMonth } from '../payout-month/payout-month';
import { PayoutTimeline } from '../payout-timeline/payout-timeline';
import { PayoutComparison } from '../payout-comparison/payout-comparison';
import { PayoutBreakdown } from '../payout-breakdown/payout-breakdown';
import { PayoutFigures } from '../payout-figures/payout-figures';
import { PayoutListSheet } from '../payout-list-sheet/payout-list-sheet';
import { PayoutBulk } from '../payout-bulk/payout-bulk';

/** The payouts of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-payout-ways',
  imports: [
    PayoutBoard,
    PayoutBreakdown,
    PayoutBulk,
    PayoutComparison,
    PayoutFigures,
    PayoutListSheet,
    PayoutMonth,
    PayoutTimeline,
    TextPipe,
  ],
  templateUrl: './payout-ways.html',
  styleUrl: './payout-ways.scss',
})
export class PayoutWays {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Payout['status'];
  }>();

  protected readonly way = signal('list');
}

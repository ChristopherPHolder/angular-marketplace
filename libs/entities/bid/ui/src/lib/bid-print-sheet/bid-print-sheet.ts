import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidLabel } from '../bid-label/bid-label';
import { BidTitlePipe } from '../bid-title-pipe';

/** One bid on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-bid-print-sheet',
  imports: [BidLabel, BidTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-print-sheet.html',
  styleUrl: './bid-print-sheet.scss',
})
export class BidPrintSheet {
  readonly bid = input.required<Bid>();

  protected print(): void {
    globalThis.print?.();
  }
}

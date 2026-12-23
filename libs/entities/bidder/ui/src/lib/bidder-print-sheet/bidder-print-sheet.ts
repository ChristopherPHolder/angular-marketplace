import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BIDDER_WAY_OPTIONS, Bidder } from '@marketplace/entities/bidder/model';

import { BidderLabel } from '../bidder-label/bidder-label';
import { BidderTitlePipe } from '../bidder-title-pipe';

/** One bidder on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-bidder-print-sheet',
  imports: [
    BidderLabel,
    BidderTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bidder-print-sheet.html',
  styleUrl: './bidder-print-sheet.scss',
})
export class BidderPrintSheet {
  readonly bidder = input.required<Bidder>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}

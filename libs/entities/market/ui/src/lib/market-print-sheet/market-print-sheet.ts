import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketLabel } from '../market-label/market-label';
import { MarketTitlePipe } from '../market-title-pipe';

/** One market on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-market-print-sheet',
  imports: [DatePipe, MarketLabel, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-print-sheet.html',
  styleUrl: './market-print-sheet.scss',
})
export class MarketPrintSheet {
  readonly market = input.required<Market>();

  protected print(): void {
    globalThis.print?.();
  }
}

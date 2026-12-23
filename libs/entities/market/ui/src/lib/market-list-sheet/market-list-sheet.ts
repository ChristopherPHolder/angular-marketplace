import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketTitlePipe } from '../market-title-pipe';

/** All markets as one table for paper, with sums below. */
@Component({
  selector: 'entity-market-list-sheet',
  imports: [DatePipe, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-list-sheet.html',
  styleUrl: './market-list-sheet.scss',
})
export class MarketListSheet {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.markets();
    return {
      listings: all.reduce((total, one) => total + (one.listings ?? 0), 0),
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}

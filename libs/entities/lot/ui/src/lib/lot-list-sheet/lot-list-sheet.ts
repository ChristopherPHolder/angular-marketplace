import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotTitlePipe } from '../lot-title-pipe';

/** All lots as one table for paper, with sums below. */
@Component({
  selector: 'entity-lot-list-sheet',
  imports: [DatePipe, LotTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './lot-list-sheet.html',
  styleUrl: './lot-list-sheet.scss',
})
export class LotListSheet {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.lots();
    return {
      estimate: all.reduce(
        (total, one) => total + (one.estimate?.amount ?? 0),
        0,
      ),
      number: all.reduce((total, one) => total + (one.number ?? 0), 0),
      startingPrice: all.reduce(
        (total, one) => total + (one.startingPrice?.amount ?? 0),
        0,
      ),
      reserve: all.reduce(
        (total, one) => total + (one.reserve?.amount ?? 0),
        0,
      ),
      highest: all.reduce(
        (total, one) => total + (one.highest?.amount ?? 0),
        0,
      ),
      bids: all.reduce((total, one) => total + (one.bids ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.lots().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}

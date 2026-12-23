import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillTitlePipe } from '../till-title-pipe';

/** All tills as one table for paper, with sums below. */
@Component({
  selector: 'entity-till-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, TextPipe, TillTitlePipe],
  templateUrl: './till-list-sheet.html',
  styleUrl: './till-list-sheet.scss',
})
export class TillListSheet {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.tills();
    return {
      float: all.reduce((total, one) => total + (one.float?.amount ?? 0), 0),
      expected: all.reduce(
        (total, one) => total + (one.expected?.amount ?? 0),
        0,
      ),
      counted: all.reduce(
        (total, one) => total + (one.counted?.amount ?? 0),
        0,
      ),
      sales: all.reduce((total, one) => total + (one.sales ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.tills().find((one) => one.float)?.float?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}

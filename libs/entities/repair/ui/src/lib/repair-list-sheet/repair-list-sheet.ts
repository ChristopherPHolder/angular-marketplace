import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairTitlePipe } from '../repair-title-pipe';

/** All repairs as one table for paper, with sums below. */
@Component({
  selector: 'entity-repair-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, RepairTitlePipe, TextPipe],
  templateUrl: './repair-list-sheet.html',
  styleUrl: './repair-list-sheet.scss',
})
export class RepairListSheet {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.repairs();
    return {
      estimate: all.reduce(
        (total, one) => total + (one.estimate?.amount ?? 0),
        0,
      ),
      cost: all.reduce((total, one) => total + (one.cost?.amount ?? 0), 0),
      minutesWorked: all.reduce(
        (total, one) => total + (one.minutesWorked ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () =>
      this.repairs().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}

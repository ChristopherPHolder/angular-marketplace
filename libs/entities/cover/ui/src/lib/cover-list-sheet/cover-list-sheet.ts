import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverTitlePipe } from '../cover-title-pipe';

/** All covers as one table for paper, with sums below. */
@Component({
  selector: 'entity-cover-list-sheet',
  imports: [CoverTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './cover-list-sheet.html',
  styleUrl: './cover-list-sheet.scss',
})
export class CoverListSheet {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.covers();
    return {
      premium: all.reduce(
        (total, one) => total + (one.premium?.amount ?? 0),
        0,
      ),
      insured: all.reduce(
        (total, one) => total + (one.insured?.amount ?? 0),
        0,
      ),
      excess: all.reduce((total, one) => total + (one.excess?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.covers().find((one) => one.premium)?.premium?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}

import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { REPAIR_STATUSES, Repair } from '@marketplace/entities/repair/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RepairTitlePipe } from '../repair-title-pipe';

/** Repairs in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-repair-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-board.html',
  styleUrl: './repair-board.scss',
})
export class RepairBoard {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    REPAIR_STATUSES.map((status) => {
      const all = this.repairs().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.estimate?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.repairs().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );
}

import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Requisitions in the order of needed by, month by month. */
@Component({
  selector: 'entity-requisition-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-timeline.html',
  styleUrl: './requisition-timeline.scss',
})
export class RequisitionTimeline {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.requisitions()
      .filter((one) => one.neededBy)
      .sort((a, b) => (a.neededBy ?? '').localeCompare(b.neededBy ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Requisition[]>();
    for (const one of dated) {
      const month = (one.neededBy ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}

import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Consignments in the order of received, month by month. */
@Component({
  selector: 'entity-consignment-timeline',
  imports: [
    ConsignmentTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './consignment-timeline.html',
  styleUrl: './consignment-timeline.scss',
})
export class ConsignmentTimeline {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.consignments()
      .filter((one) => one.receivedAt)
      .sort((a, b) => (a.receivedAt ?? '').localeCompare(b.receivedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Consignment[]>();
    for (const one of dated) {
      const month = (one.receivedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}

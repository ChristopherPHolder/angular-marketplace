import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** What happened to one requisition and what is still ahead, from its dates. */
@Component({
  selector: 'entity-requisition-activity',
  imports: [DatePipe, NumberPipe, RequisitionTitlePipe, TextPipe],
  templateUrl: './requisition-activity.html',
  styleUrl: './requisition-activity.scss',
})
export class RequisitionActivity {
  readonly requisition = input.required<Requisition>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Needed by', at: this.requisition().neededBy },
      { label: 'Asked on', at: this.requisition().createdAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}

import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** What happened to one consignment and what is still ahead, from its dates. */
@Component({
  selector: 'entity-consignment-activity',
  imports: [ConsignmentTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './consignment-activity.html',
  styleUrl: './consignment-activity.scss',
})
export class ConsignmentActivity {
  readonly consignment = input.required<Consignment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Received', at: this.consignment().receivedAt }]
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

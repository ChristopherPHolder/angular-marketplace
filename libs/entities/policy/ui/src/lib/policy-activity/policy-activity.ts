import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Policy } from '@marketplace/entities/policy/model';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** What happened to one policy and what is still ahead, from its dates. */
@Component({
  selector: 'entity-policy-activity',
  imports: [DatePipe, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-activity.html',
  styleUrl: './policy-activity.scss',
})
export class PolicyActivity {
  readonly policy = input.required<Policy>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Applies from', at: this.policy().effectiveAt },
      { label: 'Look at it again', at: this.policy().reviewAt },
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

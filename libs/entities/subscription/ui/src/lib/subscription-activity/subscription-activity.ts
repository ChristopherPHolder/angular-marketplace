import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** What happened to one subscription and what is still ahead, from its dates. */
@Component({
  selector: 'entity-subscription-activity',
  imports: [DatePipe, NumberPipe, SubscriptionTitlePipe, TextPipe],
  templateUrl: './subscription-activity.html',
  styleUrl: './subscription-activity.scss',
})
export class SubscriptionActivity {
  readonly subscription = input.required<Subscription>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Next payment', at: this.subscription().nextAt },
      { label: 'Since', at: this.subscription().startedAt },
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

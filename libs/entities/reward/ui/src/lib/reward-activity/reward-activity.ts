import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';

import { RewardTitlePipe } from '../reward-title-pipe';

/** What happened to one reward and what is still ahead, from its dates. */
@Component({
  selector: 'entity-reward-activity',
  imports: [DatePipe, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-activity.html',
  styleUrl: './reward-activity.scss',
})
export class RewardActivity {
  readonly reward = input.required<Reward>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Ends', at: this.reward().endsAt }]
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

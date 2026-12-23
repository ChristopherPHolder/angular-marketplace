import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  REWARD_STATUSES,
  Reward,
  RewardStatus,
} from '@marketplace/entities/reward/model';

const WAY: readonly RewardStatus[] = ['draft', 'offered', 'gone'];

/** What there is to know about this reward. */
@Component({
  selector: 'rewards-reward-detail-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="reward().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (reward().description; as description) {
      <section>
        <h2>{{ 'What you get' | text }}</h2>
        <p>{{ description }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class RewardDetailPageStory {
  readonly reward = input.required<Reward>();

  protected readonly statuses = REWARD_STATUSES;
  protected readonly way = WAY;
}

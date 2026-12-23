import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  Reward,
} from '@marketplace/entities/reward/model';

import { RewardTitlePipe } from '../reward-title-pipe';

/** Everything about one reward beside a list, in groups that fold. */
@Component({
  selector: 'entity-reward-detail-panel',
  imports: [DatePipe, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-detail-panel.html',
  styleUrl: './reward-detail-panel.scss',
})
export class RewardDetailPanel {
  readonly reward = input.required<Reward>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.reward().id);
    this.copied.set(true);
  }
}

import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  Reward,
} from '@marketplace/entities/reward/model';

import { RewardLabel } from '../reward-label/reward-label';
import { RewardTitlePipe } from '../reward-title-pipe';

/** One reward on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-reward-print-sheet',
  imports: [DatePipe, NumberPipe, RewardLabel, RewardTitlePipe, TextPipe],
  templateUrl: './reward-print-sheet.html',
  styleUrl: './reward-print-sheet.scss',
})
export class RewardPrintSheet {
  readonly reward = input.required<Reward>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}

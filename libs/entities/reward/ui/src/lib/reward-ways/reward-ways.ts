import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';

import { RewardBoard } from '../reward-board/reward-board';
import { RewardMonth } from '../reward-month/reward-month';
import { RewardTimeline } from '../reward-timeline/reward-timeline';
import { RewardComparison } from '../reward-comparison/reward-comparison';
import { RewardBreakdown } from '../reward-breakdown/reward-breakdown';
import { RewardFigures } from '../reward-figures/reward-figures';
import { RewardWall } from '../reward-wall/reward-wall';
import { RewardListSheet } from '../reward-list-sheet/reward-list-sheet';
import { RewardBulk } from '../reward-bulk/reward-bulk';

/** The rewards of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-reward-ways',
  imports: [
    RewardBoard,
    RewardBreakdown,
    RewardBulk,
    RewardComparison,
    RewardFigures,
    RewardListSheet,
    RewardMonth,
    RewardTimeline,
    RewardWall,
    TextPipe,
  ],
  templateUrl: './reward-ways.html',
  styleUrl: './reward-ways.scss',
})
export class RewardWays {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Reward['status'];
  }>();

  protected readonly way = signal('list');
}

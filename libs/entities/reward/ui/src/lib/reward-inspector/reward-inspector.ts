import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';

import { RewardDetailPanel } from '../reward-detail-panel/reward-detail-panel';
import { RewardPrintSheet } from '../reward-print-sheet/reward-print-sheet';
import { RewardQuickEdit } from '../reward-quick-edit/reward-quick-edit';
import { RewardActivity } from '../reward-activity/reward-activity';
import { RewardFlow } from '../reward-flow/reward-flow';

/** More ways to look at one reward. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-reward-inspector',
  imports: [
    RewardActivity,
    RewardDetailPanel,
    RewardFlow,
    RewardPrintSheet,
    RewardQuickEdit,
    TextPipe,
  ],
  templateUrl: './reward-inspector.html',
  styleUrl: './reward-inspector.scss',
})
export class RewardInspector {
  readonly reward = input.required<Reward>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Reward>>();

  protected readonly way = signal('');
}

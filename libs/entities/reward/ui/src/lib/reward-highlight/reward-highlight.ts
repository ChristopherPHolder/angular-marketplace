import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';

/** What people look for in a reward. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-reward-highlight',
  imports: [TextPipe],
  templateUrl: './reward-highlight.html',
})
export class RewardHighlight {
  readonly reward = input.required<Reward>();
}

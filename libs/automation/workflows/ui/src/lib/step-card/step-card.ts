import { Component, computed, input } from '@angular/core';
import {
  FlowStep,
  FlowValue,
  stepSummary,
  stepTitle,
} from '@marketplace/automation/workflows/util';
import { PhrasePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { stepIcon } from '../step-icon';

/** What became of a step in a run, or while somebody tries the workflow. */
export type StepState = 'done' | 'waiting' | 'failed' | 'skipped';

const STATE_ICONS: Readonly<Record<StepState, IconName | undefined>> = {
  done: 'check',
  waiting: 'clock',
  failed: 'warning',
  skipped: undefined,
};
const STATE_LABELS: Readonly<Record<StepState, string>> = {
  done: 'Done',
  waiting: 'Waiting',
  failed: 'Failed',
  skipped: 'Skipped',
};

/** One step the way it looks everywhere: what it is, what it does, and how it went. */
@Component({
  selector: 'automation-step-card',
  imports: [Icon, PhrasePipe, TextPipe],
  templateUrl: './step-card.html',
  styleUrl: './step-card.scss',
  host: {
    '[attr.data-type]': 'step().type',
    '[attr.data-state]': 'state()',
    '[class.wrong]': 'problems() > 0',
  },
})
export class StepCard {
  readonly step = input.required<FlowStep>();
  /** What is known at this step, so that `total` reads "Total". */
  readonly known = input<readonly FlowValue[]>([]);
  readonly state = input<StepState>();
  /** How many things somebody has to correct. */
  readonly problems = input(0);

  protected readonly icon = computed(() => stepIcon(this.step()));
  protected readonly title = computed(() => stepTitle(this.step()));
  protected readonly summary = computed(() =>
    stepSummary(this.step(), this.known()),
  );
  protected readonly stateIcon = computed(() => {
    const state = this.state();
    return state && STATE_ICONS[state];
  });
  protected readonly stateLabel = computed(() => {
    const state = this.state();
    return state ? STATE_LABELS[state] : '';
  });
}

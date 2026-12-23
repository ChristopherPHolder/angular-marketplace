import { Component, computed, inject, output } from '@angular/core';
import {
  FlowStep,
  FlowStepType,
  STEP_TYPES,
} from '@marketplace/automation/workflows/util';
import { stepIcon } from '@marketplace/automation/workflows/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { FlowChoices } from '../flow-choices';
import { firstSettings } from '../step-form';

export type NewStep = Pick<FlowStep, 'type' | 'uses' | 'settings'>;

/** Everything has its place in the list of actions, or is one of these. */
const DECISIONS: readonly FlowStepType[] = [
  'condition',
  'branch',
  'wait',
  'approval',
  'end',
];

/** What can come next: something the platform does, or something to think about first. */
@Component({
  selector: 'automation-add-step',
  imports: [Icon, TextPipe],
  templateUrl: './add-step.html',
  styleUrl: './add-step.scss',
})
export class AddStep {
  private readonly choices = inject(FlowChoices);

  readonly added = output<NewStep>();

  protected readonly groups = computed(() => [
    {
      name: 'It does something',
      steps: this.choices.actions().map(({ name, label }) => ({
        label,
        about: '',
        icon: stepIcon({ type: 'action', uses: name }),
        made: { type: 'action', uses: name, settings: {} } satisfies NewStep,
      })),
    },
    {
      name: 'It thinks, waits or asks',
      steps: STEP_TYPES.filter(({ value }) => DECISIONS.includes(value)).map(
        ({ value, label, about }) => ({
          label,
          about,
          icon: stepIcon({ type: value }),
          made: {
            type: value,
            settings: firstSettings(value),
          } satisfies NewStep,
        }),
      ),
    },
  ]);
}

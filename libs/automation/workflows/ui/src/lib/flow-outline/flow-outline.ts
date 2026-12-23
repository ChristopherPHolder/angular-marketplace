import { Component, computed, input, output } from '@angular/core';
import {
  Flow,
  portsOf,
  stepAfter,
  stepTitle,
  valuesAt,
} from '@marketplace/automation/workflows/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StepCard, StepState } from '../step-card/step-card';

/** The same workflow as a list, from top to bottom, for whoever can't see the picture or finds a list quicker. */
@Component({
  selector: 'automation-flow-outline',
  imports: [StepCard, TextPipe],
  templateUrl: './flow-outline.html',
  styleUrl: './flow-outline.scss',
})
export class FlowOutline {
  readonly flow = input.required<Flow>();
  readonly selected = input<string>();
  readonly states = input<Readonly<Record<string, StepState>>>({});

  readonly chosen = output<string>();

  protected readonly rows = computed(() => {
    const flow = this.flow();
    return [...flow.steps]
      .sort((one, other) => one.y - other.y || one.x - other.x)
      .map((step) => {
        const ways = portsOf(step).map((port) => {
          const next = stepAfter(flow, step.id, port.name);
          return { ...port, next: next && stepTitle(next) };
        });
        return {
          step,
          known: valuesAt(flow, step.id),
          state: this.states()[step.id],
          ways:
            ways.length > 1
              ? ways.filter(({ next, isUnusual }) => next || !isUnusual)
              : [],
        };
      });
  });
}

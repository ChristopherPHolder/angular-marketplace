import { Component, computed, input } from '@angular/core';
import {
  Flow,
  FlowStep,
  actionOf,
  portsOf,
  stepOf,
} from '@marketplace/automation/workflows/util';
import { stepIcon } from '@marketplace/automation/workflows/ui';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';

/** How each step went. */
const RESULTS: Readonly<
  Record<
    string,
    {
      readonly label: string;
      readonly tone: 'success' | 'warning' | 'danger' | 'neutral';
    }
  >
> = {
  done: { label: 'Done', tone: 'success' },
  waiting: { label: 'Waiting', tone: 'warning' },
  running: { label: 'Running', tone: 'neutral' },
  failed: { label: 'Failed', tone: 'danger' },
};

/** Kept by those who run it, and nothing people need to read. */
const HIDDEN: readonly string[] = ['asked', 'answers'];

/** Everything a run did, step by step: what it was told, what came of it, and how long it took. */
@Component({
  selector: 'automation-run-steps',
  imports: [Badge, Icon, TextPipe, TimePipe],
  templateUrl: './run-steps.html',
  styleUrl: './run-steps.scss',
})
export class RunSteps {
  readonly steps = input.required<readonly WorkflowRunStep[]>();
  /** The version that ran, for the names of its ways and fields. */
  readonly flow = input.required<Flow>();

  protected readonly rows = computed(() =>
    this.steps().map((kept) => {
      const step = stepOf(this.flow(), kept.stepId);
      return {
        kept,
        icon: stepIcon({
          type: kept.type as FlowStep['type'],
          uses: step?.uses,
        }),
        result: RESULTS[kept.result] ?? RESULTS['running'],
        way: wayOf(step, kept.port),
        facts: [...factsOf(kept.input, step), ...factsOf(kept.output, step)],
        answers: answersOf(kept),
      };
    }),
  );
}

/** Which way it went. Only worth saying where there are several. */
function wayOf(
  step: FlowStep | undefined,
  port: string | undefined,
): string | undefined {
  const ports = step ? portsOf(step) : [];
  return ports.length > 1 && port !== 'next'
    ? ports.find(({ name }) => name === port)?.label
    : undefined;
}

function factsOf(
  values: WorkflowRunStep['input'] = {},
  step: FlowStep | undefined,
) {
  const { fields = [], gives = [] } = actionOf(step?.uses) ?? {};
  return Object.entries(values)
    .filter(
      ([name, value]) =>
        !HIDDEN.includes(name) &&
        ['string', 'number', 'boolean'].includes(typeof value),
    )
    .map(([name, value]) => {
      const field = fields.find((one) => one.name === name);
      return {
        label:
          field?.label ?? gives.find((one) => one.name === name)?.label ?? name,
        value:
          field?.options?.find((one) => one.value === value)?.label ??
          String(value),
      };
    });
}

interface Answer {
  readonly answeredById: string;
  readonly answer: string;
  readonly at: string;
  readonly note?: string;
}

function answersOf({ output }: WorkflowRunStep): readonly Answer[] {
  const answers = output?.['answers'];
  return Array.isArray(answers) ? (answers as readonly Answer[]) : [];
}

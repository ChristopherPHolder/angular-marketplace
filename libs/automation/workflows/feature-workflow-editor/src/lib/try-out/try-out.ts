import {
  Component,
  computed,
  effect,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { StepCard } from '@marketplace/automation/workflows/ui';
import {
  Flow,
  FlowStep,
  FlowValue,
  FlowValues,
  exampleValues,
  portsOf,
  triggerOf,
  tryFlow,
  valuesOfTrigger,
} from '@marketplace/automation/workflows/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import type { FieldSchema, FormSchema } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

/** Goes through a workflow with an example. Nothing really happens. */
@Component({
  selector: 'automation-try-out',
  imports: [SchemaForm, SegmentedControl, SegmentedOption, StepCard, TextPipe],
  templateUrl: './try-out.html',
  styleUrl: './try-out.scss',
})
export class TryOut {
  readonly flow = input.required<Flow>();
  /** The ids of the steps it came by, whenever that changes. */
  readonly tried = output<readonly string[]>();

  private readonly start = computed(() =>
    this.flow().steps.find(({ type }) => type === 'trigger'),
  );
  protected readonly about = computed(() => triggerOf(this.start()?.uses));
  protected readonly known = computed(() =>
    valuesOfTrigger(this.start()?.uses),
  );
  protected readonly schema = computed(
    (): FormSchema => ({ fields: this.known().map(toField) }),
  );
  protected readonly example = computed(
    (): FlowValues =>
      Object.fromEntries(
        Object.entries(exampleValues(this.known())).map(([name, value]) => {
          const isDate = this.known().some(
            (one) => one.name === name && one.type === 'date',
          );
          // A field for a day knows no time.
          return [name, isDate ? String(value).slice(0, 10) : value];
        }),
      ),
  );
  private readonly values = linkedSignal<FlowValues>(() => this.example());
  /** What somebody decided on the way, by the id of the step. */
  private readonly answers = signal<Readonly<Record<string, string>>>({});

  protected readonly steps = computed(() =>
    tryFlow(this.flow(), this.values(), { answers: this.answers() }).map(
      (one) => ({
        ...one,
        ways: hasToBeAsked(one.step) ? portsOf(one.step) : [],
        says: saidBy(one.input),
      }),
    ),
  );

  constructor() {
    effect(() => this.tried.emit(this.steps().map(({ step }) => step.id)));
  }

  protected go(values: Readonly<Record<string, unknown>>): void {
    this.values.set(values as FlowValues);
  }

  protected decide({ id }: FlowStep, port: string): void {
    this.answers.update((answers) => ({ ...answers, [id]: port }));
  }
}

/** Only time and people know which way these go. */
const hasToBeAsked = (step: FlowStep) =>
  ['approval', 'wait', 'action'].includes(step.type) &&
  portsOf(step).length > 1;

/** The texts it would write, with everything filled in. */
function saidBy(
  input: Readonly<Record<string, unknown>> = {},
): readonly string[] {
  return ['title', 'subject', 'text', 'note'].flatMap((name) => {
    const text = input[name];
    return typeof text === 'string' && text ? [text] : [];
  });
}

function toField({ name, label, type, options }: FlowValue): FieldSchema {
  const required = true;
  switch (type) {
    case 'number':
    case 'money':
      return { name, label, type: 'number', required };
    case 'yes-no':
      return { name, label, type: 'yes-no' };
    case 'choice':
      return { name, label, type: 'choice', options, required };
    case 'date':
      return { name, label, type: 'date', required };
    default:
      return { name, label, type: 'text', required };
  }
}

import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  untracked,
} from '@angular/core';
import {
  FlowConditions,
  FlowOperator,
  FlowStep,
  FlowValue,
  OPERATORS,
  STEP_TYPES,
  canConnect,
  changeStep,
  connect,
  disconnect,
  portsOf,
  removeStep,
  stepAfter,
  stepTitle,
} from '@marketplace/automation/workflows/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CustomField, SchemaForm } from '@marketplace/core/forms/ui';
import type { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PhrasePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import {
  Rule,
  RuleBuilder,
  RuleComparison,
  RuleField,
  RuleGroup,
  isRuleGroup,
} from '@marketplace/design-system/rule-builder';
import { Select } from '@marketplace/design-system/select';
import { FlowChoices } from '../flow-choices';
import { FlowEditing } from '../flow-editing';
import { answersOf, stepForm, stepFrom } from '../step-form';

/** What one step does, and where it goes from there. Every change counts at once. */
@Component({
  selector: 'automation-step-settings',
  imports: [
    Alert,
    Button,
    CustomField,
    FormField,
    Icon,
    PhrasePipe,
    RuleBuilder,
    SchemaForm,
    Select,
    TextPipe,
  ],
  templateUrl: './step-settings.html',
  styleUrl: './step-settings.scss',
  host: { '(focusin)': 'remember($event)' },
})
export class StepSettings {
  private readonly editing = inject(FlowEditing);
  private readonly choices = inject(FlowChoices);
  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Where a value is put when somebody chooses one to mention. */
  private writing: HTMLInputElement | HTMLTextAreaElement | undefined;

  readonly step = input.required<FlowStep>();
  readonly closed = output<void>();

  private readonly here = computed(() => this.choices.for(this.step().id));
  protected readonly kind = computed(() =>
    STEP_TYPES.find(({ value }) => value === this.step().type),
  );
  /** All that is missing in one box, and what is only good to know in another. */
  protected readonly problems = computed(() => {
    const { id } = this.step();
    const all = this.choices.problems().filter(({ stepId }) => stepId === id);
    const groups = [
      { tone: 'danger' as const, level: 'error' },
      { tone: 'info' as const, level: 'hint' },
    ];
    return groups
      .map(({ tone, level }) => ({
        tone,
        problems: all.filter((one) => one.level === level),
      }))
      .filter(({ problems }) => problems.length);
  });
  protected readonly schema = computed(
    (): FormSchema => stepForm(this.step(), this.here()),
    { equal: isSame },
  );
  /**
   * What the form starts with. It keeps what somebody types, and starts again
   * for another step, after an undo, and when other questions are asked.
   */
  protected readonly answers = linkedSignal<string, FormValues>({
    source: () => {
      const { id, uses, settings } = this.step();
      return [id, uses, settings['field'], this.editing.round()].join(' ');
    },
    computation: () =>
      untracked(() =>
        answersOf(this.step(), stepForm(this.step(), this.here())),
      ),
  });
  /** What a text can mention, such as the number of the order. */
  protected readonly mentions = computed(() =>
    this.step().type === 'action' &&
    this.schema().fields.some(({ type }) => type === 'long-text')
      ? this.here().known
      : [],
  );
  protected readonly ways = computed(() => {
    const step = this.step();
    const flow = this.editing.flow();
    return portsOf(step).map(({ name, label }) => ({
      name,
      label,
      to: stepAfter(flow, step.id, name)?.id ?? '',
      options: flow.steps.filter(({ id }) =>
        canConnect(flow, { from: step.id, port: name, to: id }),
      ),
    }));
  });

  protected readonly titleOf = stepTitle;
  protected readonly ruleFields = computed(() =>
    this.here().known.map((value) => this.toRuleField(value)),
  );
  protected readonly comparisons = computed((): readonly RuleComparison[] =>
    OPERATORS.map(({ value, label, types, isAlone }) => ({
      value,
      label: this.texts.text(label),
      types: types.map((type) => (type === 'money' ? 'number' : type)),
      isAlone,
      ...(types.includes('date') && !isAlone
        ? { takes: 'number' as const, unit: this.texts.text('days') }
        : {}),
    })),
  );
  protected readonly ruleTexts = computed(() => {
    const text = (english: string) => this.texts.text(english);
    return {
      match: text('How many have to be true'),
      all: text('All of them'),
      any: text('One of them'),
      and: text('and'),
      or: text('or'),
      field: text('What to look at'),
      comparison: text('How to compare it'),
      value: text('Compared with'),
      add: text('Add a line'),
      addGroup: text('Add a group'),
      remove: text('Remove'),
      group: text('Group'),
      empty: text('Without a line it never goes this way.'),
    };
  });

  protected change(answers: FormValues): void {
    const { id } = this.step();
    this.editing.change(
      (flow) => changeStep(flow, id, stepFrom(this.step(), answers)),
      `step ${id}`,
    );
  }

  protected toRules(value: unknown): RuleGroup {
    const { match, rules } = value as FlowConditions;
    return {
      match,
      rules: rules.map(({ field, is, value: than }) => ({
        field,
        comparison: is,
        ...(typeof than === 'boolean' || than === undefined
          ? {}
          : { value: than }),
      })),
    };
  }

  protected fromRules({ match, rules }: RuleGroup): FlowConditions {
    return {
      match,
      rules: rules
        .filter((rule): rule is Rule => !isRuleGroup(rule))
        .map(({ field, comparison, value }) => ({
          field,
          is: comparison as FlowOperator,
          ...(value === undefined ? {} : { value }),
        })),
    };
  }

  protected lead(port: string, to: string): void {
    const from = this.step().id;
    this.editing.change((flow) =>
      to ? connect(flow, { from, port, to }) : disconnect(flow, { from, port }),
    );
  }

  protected remove(): void {
    const { id } = this.step();
    this.editing.change((flow) => removeStep(flow, id));
    this.closed.emit();
  }

  protected remember({ target }: FocusEvent): void {
    const isText =
      target instanceof HTMLTextAreaElement ||
      (target instanceof HTMLInputElement && target.type === 'text');
    if (isText) this.writing = target;
  }

  /** Puts it where somebody was writing, or else at the end of the longest text. */
  protected mention({ name }: FlowValue): void {
    const field =
      this.writing && this.host.nativeElement.contains(this.writing)
        ? this.writing
        : this.host.nativeElement.querySelector('textarea');
    if (!field) return;
    const { selectionStart, selectionEnd, value } = field;
    field.setRangeText(
      `{${name}}`,
      selectionStart ?? value.length,
      selectionEnd ?? value.length,
      'end',
    );
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.focus();
  }

  private toRuleField({ name, label, type, options }: FlowValue): RuleField {
    return {
      name,
      label: this.texts.text(label),
      type: type === 'money' ? 'number' : type,
      ...(type === 'money'
        ? { unit: this.market.configuration().currency }
        : {}),
      ...(options
        ? {
            options: options.map((option) => ({
              value: option.value,
              label: this.texts.text(option.label),
            })),
          }
        : {}),
    };
  }
}

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

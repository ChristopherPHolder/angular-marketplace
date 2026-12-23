import {
  BY_TIME,
  FlowAction,
  FlowConditions,
  FlowStep,
  FlowTrigger,
  FlowValue,
  actionOf,
  readConditions,
} from '@marketplace/automation/workflows/util';
import type {
  FieldOption,
  FieldSchema,
  FormSchema,
  FormValues,
} from '@marketplace/core/forms/util';

/** What there is to choose from while a step is set up. */
export interface StepChoices {
  /** What is known when it gets there. */
  readonly known: readonly FlowValue[];
  readonly triggers: readonly FlowTrigger[];
  readonly actions: readonly FlowAction[];
  readonly colleagues: readonly FieldOption[];
  readonly chains: readonly FieldOption[];
  readonly tables: readonly FieldOption[];
  readonly workflows: readonly FieldOption[];
}

/** Their names can't be the same as those of an action's own fields. */
const NAME = 'stepName';
const USES = 'stepUses';
/** The answer is a whole condition, so whoever shows the form draws it. */
export const CONDITIONS = 'conditions';

const nameField: FieldSchema = {
  name: NAME,
  label: 'What you call it',
  type: 'text',
  max: 60,
  help: 'Leave it empty, and it says what it does.',
};
const toChoose = (
  all: readonly { readonly name: string; readonly label: string }[],
): readonly FieldOption[] =>
  all.map(({ name, label }) => ({ value: name, label }));
const optionsOf = (all: Readonly<Record<string, string>>) =>
  Object.entries(all).map(([value, label]) => ({ value, label }));

/** The questions about a step. They depend on what was answered so far. */
export function stepForm(step: FlowStep, choices: StepChoices): FormSchema {
  return { fields: [...fieldsOf(step, choices), nameField] };
}

function fieldsOf(
  { type, uses, settings }: FlowStep,
  choices: StepChoices,
): readonly FieldSchema[] {
  switch (type) {
    case 'trigger':
      return [
        {
          name: USES,
          label: 'What it starts with',
          type: 'choice',
          required: true,
          options: toChoose(choices.triggers),
        },
        ...(uses === BY_TIME ? scheduleFields(settings['every']) : []),
      ];
    case 'condition':
      return [
        { name: CONDITIONS, label: 'What has to be true', type: 'custom' },
      ];
    case 'branch':
      return branchFields(settings['field'], choices.known);
    case 'wait':
      return waitFields(settings['for'], choices.triggers);
    case 'approval':
      return [
        {
          name: 'chainId',
          label: 'Who has to approve it',
          type: 'choice',
          required: true,
          options: choices.chains,
          ...(choices.chains.length
            ? {}
            : { help: 'There is no approval chain yet. Make one first.' }),
        },
      ];
    case 'table':
      return [
        {
          name: 'tableId',
          label: 'Decision table',
          type: 'choice',
          required: true,
          options: choices.tables,
        },
      ];
    case 'action':
      return [
        {
          name: USES,
          label: 'What this step does',
          type: 'choice',
          required: true,
          options: toChoose(choices.actions),
        },
        ...(actionOf(uses)?.fields ?? []).map((field) =>
          withPeople(field, choices),
        ),
      ];
    case 'end':
      return [];
  }
}

/** The catalog doesn't know who works here, or which workflows there are. */
function withPeople(field: FieldSchema, choices: StepChoices): FieldSchema {
  const options = {
    recipientId: choices.colleagues,
    assigneeId: choices.colleagues,
    workflowId: choices.workflows,
  }[field.name];
  return options ? { ...field, type: 'choice', options } : field;
}

function scheduleFields(every: unknown): readonly FieldSchema[] {
  const number = { type: 'number', required: true, min: 1 } as const;
  return [
    {
      name: 'every',
      label: 'How often',
      type: 'choice',
      required: true,
      options: optionsOf({
        hour: 'Every hour',
        day: 'Every day',
        week: 'Every week',
        month: 'Every month',
      }),
    },
    ...(every === 'week'
      ? [
          {
            name: 'days',
            label: 'On which days',
            type: 'choices',
            min: 1,
            options: optionsOf({
              1: 'Monday',
              2: 'Tuesday',
              3: 'Wednesday',
              4: 'Thursday',
              5: 'Friday',
              6: 'Saturday',
              7: 'Sunday',
            }),
          } as const,
        ]
      : []),
    ...(every === 'month'
      ? [
          {
            ...number,
            name: 'dayOfMonth',
            label: 'On which day of the month',
            max: 31,
            help: 'In a shorter month it is the last day.',
          },
        ]
      : []),
    { name: 'at', label: 'At what time', type: 'time', required: true },
    ...(every === 'day' || every === 'month'
      ? [
          {
            name: 'weekend',
            label: 'On a weekend',
            type: 'choice',
            required: true,
            options: optionsOf({
              run: 'Like on any other day',
              skip: 'Not at all',
              monday: 'On Monday instead',
            }),
          } as const,
        ]
      : []),
  ];
}

function branchFields(
  chosen: unknown,
  known: readonly FlowValue[],
): readonly FieldSchema[] {
  const field = known.find(({ name }) => name === chosen);
  return [
    {
      name: 'field',
      label: 'What to tell apart',
      type: 'choice',
      required: true,
      options: toChoose(
        known.filter(({ type }) => type === 'choice' || type === 'text'),
      ),
    },
    ...(field?.options
      ? [
          {
            name: 'cases',
            label: 'Which of them get their own way',
            type: 'choices',
            min: 1,
            options: field.options,
          } as const,
        ]
      : []),
    ...(field && !field.options
      ? [
          {
            name: 'cases',
            label: 'Which of them get their own way',
            type: 'long-text',
            required: true,
            help: 'One on each line. Everything else goes another way.',
          } as const,
        ]
      : []),
  ];
}

function waitFields(
  until: unknown,
  triggers: readonly FlowTrigger[],
): readonly FieldSchema[] {
  return [
    {
      name: 'for',
      label: 'What it waits for',
      type: 'choice',
      required: true,
      options: optionsOf({
        time: 'Only for time to pass',
        topic: 'For something to happen',
      }),
    },
    ...(until === 'topic'
      ? [
          {
            name: 'topic',
            label: 'What has to happen',
            type: 'choice',
            required: true,
            options: toChoose(triggers.filter(({ about }) => about)),
          } as const,
        ]
      : []),
    {
      name: 'amount',
      label: until === 'topic' ? 'How long at most' : 'How long',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'unit',
      label: 'Counted in',
      type: 'choice',
      required: true,
      options: optionsOf({ minutes: 'Minutes', hours: 'Hours', days: 'Days' }),
    },
  ];
}

/** What a step says before anybody changed it, so there is less to fill in. */
export function firstSettings(type: FlowStep['type']): FlowStep['settings'] {
  return type === 'wait' ? { for: 'time', amount: 1, unit: 'days' } : {};
}

const FIRST_SCHEDULE = {
  every: 'day',
  interval: 1,
  at: '08:00',
  days: [1],
  dayOfMonth: 1,
  weekend: 'run',
};

/** What the form starts with. */
export function answersOf(step: FlowStep, schema: FormSchema): FormValues {
  const { type, uses, name, settings } = step;
  const all: FormValues = {
    ...settings,
    [NAME]: name ?? '',
    [USES]: uses ?? '',
    ...(type === 'condition' ? { [CONDITIONS]: readConditions(settings) } : {}),
    ...(uses === BY_TIME ? { ...FIRST_SCHEDULE, ...settings } : {}),
  };
  return Object.fromEntries(
    schema.fields.map((field) => [
      field.name,
      asAnswer(field, all[field.name]),
    ]),
  );
}

/** Days are numbers, and cases are a list. The form has texts for both. */
function asAnswer({ type, name }: FieldSchema, value: unknown): unknown {
  if (type === 'choices' && Array.isArray(value)) return value.map(String);
  if (name === 'cases' && type === 'long-text' && Array.isArray(value)) {
    return value.join('\n');
  }
  return value;
}

/** What the answers make of the step. */
export function stepFrom(
  { type, uses, settings }: FlowStep,
  answers: FormValues,
): Partial<FlowStep> {
  const {
    [NAME]: name,
    [USES]: chosen = uses,
    [CONDITIONS]: conditions,
    ...others
  } = answers;
  const next = chosen ? String(chosen) : undefined;
  return {
    name: String(name ?? '').trim() || undefined,
    uses: next,
    settings:
      type === 'condition'
        ? { ...(conditions as FlowConditions) }
        : settingsFrom({ type, uses: next, settings }, others),
  };
}

function settingsFrom(
  { type, uses, settings }: Pick<FlowStep, 'type' | 'uses' | 'settings'>,
  answers: FormValues,
): FlowStep['settings'] {
  switch (type) {
    case 'trigger':
      return uses === BY_TIME
        ? { ...FIRST_SCHEDULE, ...settings, ...tidy(answers) }
        : {};
    case 'action':
      return tidy(answersFor(actionOf(uses)?.fields ?? [], answers));
    case 'branch': {
      // The cases of a topic mean nothing for a priority.
      const { cases, ...others } = tidy(answers);
      return others['field'] === settings['field'] && cases
        ? { ...others, cases }
        : others;
    }
    default:
      return tidy(answers);
  }
}

/** Another action may ask the same, such as for a subject. What it doesn't ask is forgotten. */
function answersFor(
  fields: readonly FieldSchema[],
  answers: FormValues,
): FormValues {
  const fitting = fields.filter(
    ({ name, options }) =>
      name in answers &&
      (!options || options.some(({ value }) => value === answers[name])),
  );
  return Object.fromEntries(fitting.map(({ name }) => [name, answers[name]]));
}

function tidy(answers: FormValues): FormValues {
  const said = Object.entries(answers).filter(
    ([, value]) => value !== '' && value !== null && value !== undefined,
  );
  return Object.fromEntries(
    said.map(([name, value]) => {
      if (name === 'days' && Array.isArray(value)) {
        return [name, value.map(Number)];
      }
      return name === 'cases' ? [name, casesFrom(value)] : [name, value];
    }),
  );
}

function casesFrom(value: unknown): readonly string[] {
  const all = Array.isArray(value)
    ? value.map(String)
    : String(value).split('\n');
  return [...new Set(all.map((one) => one.trim()).filter(Boolean))];
}

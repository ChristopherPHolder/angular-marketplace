import type { Phrase } from '@marketplace/core/localization/util';
import { operatorOf, readConditions } from './conditions';
import { actionOf, triggerOf } from './flow-catalog';
import { FlowStep, FlowStepType } from './flow';
import { FlowValue } from './flow-values';

/** What each kind of step is called where people choose one. */
export const STEP_TYPES: readonly {
  readonly value: FlowStepType;
  readonly label: string;
  readonly about: string;
}[] = [
  { value: 'trigger', label: 'Start', about: 'What it starts with' },
  {
    value: 'condition',
    label: 'Condition',
    about: 'Goes one way or the other',
  },
  { value: 'branch', label: 'Branches', about: 'Tells several cases apart' },
  {
    value: 'wait',
    label: 'Wait',
    about: 'For a while, or until something happens',
  },
  { value: 'table', label: 'Decision table', about: 'Looks up what applies' },
  {
    value: 'approval',
    label: 'Approval',
    about: 'Asks people before it goes on',
  },
  { value: 'action', label: 'Action', about: 'Does something' },
  { value: 'end', label: 'End', about: 'Nothing comes after it' },
];

/** The first line of a step: its own name, or what it does. */
export function stepTitle({ name, type, uses }: FlowStep): string {
  if (name) return name;
  const known =
    type === 'trigger'
      ? triggerOf(uses)
      : type === 'action'
        ? actionOf(uses)
        : undefined;
  return (
    known?.label ??
    STEP_TYPES.find(({ value }) => value === type)?.label ??
    type
  );
}

/** The second line: the part of its settings people want to see without opening it. */
export function stepSummary(
  step: FlowStep,
  known: readonly FlowValue[] = [],
): Phrase | undefined {
  const { type, settings } = step;
  const labelOf = (name: unknown) =>
    known.find((one) => one.name === name)?.label ?? String(name ?? '');
  switch (type) {
    case 'condition': {
      const { rules } = readConditions(settings);
      const [first] = rules;
      if (!first) return undefined;
      const { label = '', isAlone } = operatorOf(first.is) ?? {};
      const values = {
        field: labelOf(first.field),
        is: label,
        value: String(first.value ?? ''),
      };
      const text = isAlone ? '{field} {is}' : '{field} {is} {value}';
      return rules.length > 1
        ? {
            text: `${text}, and {count} more`,
            values: { ...values, count: rules.length - 1 },
          }
        : { text, values };
    }
    case 'branch':
      return settings['field']
        ? { text: 'By {field}', values: { field: labelOf(settings['field']) } }
        : undefined;
    case 'wait':
      return waitText(settings);
    case 'action': {
      const [main] =
        actionOf(step.uses)?.fields.filter(
          ({ type: kind }) => kind !== 'custom',
        ) ?? [];
      const value = main && settings[main.name];
      if (value === undefined || value === '') return undefined;
      const option = main.options?.find((one) => one.value === value);
      return { text: option?.label ?? String(value) };
    }
    default:
      return undefined;
  }
}

function waitText({
  for: until,
  topic,
  amount,
  unit,
}: FlowStep['settings']): Phrase | undefined {
  const count = Number(amount);
  if (!count) return undefined;
  if (until === 'topic') {
    const { label = '' } = triggerOf(String(topic)) ?? {};
    return { text: label };
  }
  return {
    text:
      { minutes: '{count} minutes', hours: '{count} hours' }[String(unit)] ??
      '{count} days',
    values: { count },
  };
}

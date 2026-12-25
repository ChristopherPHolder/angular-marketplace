import { KindChoice } from './kind';

/**
 * How to show an answer: `choiceIn(VEHICLE_STATUSES, vehicle.status)`. A source
 * may know answers this version doesn't, so those show as they are.
 */
export function choiceIn<Value extends string>(
  choices: readonly KindChoice<Value>[],
  value: Value,
): KindChoice<Value> {
  return (
    choices.find((choice) => choice.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

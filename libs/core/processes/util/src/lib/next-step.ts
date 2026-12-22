/** Something that can be done next. */
export interface NextStep<Value extends string = string> {
  /** What it becomes, such as `accepted`. */
  readonly value: Value;
  /** What the button says: `Accept`. */
  readonly label: string;
  /** People may regret it, so it asks before it happens. */
  readonly isFinal?: boolean;
}

/** A step for several at once. */
export interface SharedStep<Value extends string = string>
  extends NextStep<Value> {
  /** How many of them can take it. */
  readonly count: number;
}

/**
 * What can be done with at least one of these, and with how many of them.
 *
 * @param stepsOf what one of them can do now
 */
export function sharedSteps<Item, Value extends string>(
  items: readonly Item[],
  stepsOf: (item: Item) => readonly NextStep<Value>[],
): readonly SharedStep<Value>[] {
  const found = new Map<Value, SharedStep<Value>>();
  for (const step of items.flatMap(stepsOf)) {
    const count = (found.get(step.value)?.count ?? 0) + 1;
    found.set(step.value, { ...step, count });
  }
  return [...found.values()];
}

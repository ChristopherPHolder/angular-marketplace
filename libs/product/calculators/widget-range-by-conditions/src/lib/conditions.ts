import { Condition } from './range-by-conditions-options';

export interface ConditionGroup {
  readonly name: string;
  readonly options: readonly Condition[];
}

/** By what they are about, in the order the market wrote them. */
export function groupsOf(
  conditions: readonly Condition[],
): readonly ConditionGroup[] {
  const names = [...new Set(conditions.map(({ group }) => group))];
  return names.map((name) => ({
    name,
    options: conditions.filter(({ group }) => group === name),
  }));
}

/** The one somebody chose of each group, or else the first. */
export const chosenOf = (
  groups: readonly ConditionGroup[],
  chosen: Readonly<Record<string, string>>,
): readonly Condition[] =>
  groups.map(
    ({ name, options }) =>
      options.find((one) => one.name === chosen[name]) ?? options[0],
  );

/** Several at once make it worse together: cold and fast is half of half. */
export const shareLeft = (conditions: readonly Condition[]): number =>
  conditions.reduce((share, { percent }) => (share * percent) / 100, 1);

/** The most it can be, whatever somebody chooses. */
export const bestShare = (groups: readonly ConditionGroup[]): number =>
  groups.reduce(
    (share, { options }) =>
      share * (Math.max(...options.map(({ percent }) => percent)) / 100),
    1,
  );

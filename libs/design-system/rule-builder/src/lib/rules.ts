export type RuleFieldType = 'text' | 'number' | 'choice' | 'yes-no' | 'date';

export interface RuleOption {
  readonly value: string;
  readonly label: string;
}

/** Something a rule can be about, such as the total of an order. */
export interface RuleField {
  readonly name: string;
  readonly label: string;
  readonly type: RuleFieldType;
  /** For a `choice`. */
  readonly options?: readonly RuleOption[];
  /** Shown behind a number, such as a currency. */
  readonly unit?: string;
  /** Fields of one group stand together in the list. */
  readonly group?: string;
}

/** A way to compare, such as "is more than". */
export interface RuleComparison {
  readonly value: string;
  readonly label: string;
  readonly types: readonly RuleFieldType[];
  /** Compares with nothing, such as "is missing". */
  readonly isAlone?: boolean;
  /** Takes something else than the field holds: a date is "more than 5 days ago". */
  readonly takes?: RuleFieldType;
  /** For the number it takes, such as "days". */
  readonly unit?: string;
}

export interface Rule {
  readonly field: string;
  readonly comparison: string;
  readonly value?: string | number;
}

/** Rules of which all have to be true, or one. A group can hold others. */
export interface RuleGroup {
  readonly match: 'all' | 'any';
  readonly rules: readonly (Rule | RuleGroup)[];
}

export function isRuleGroup(rule: Rule | RuleGroup): rule is RuleGroup {
  return 'rules' in rule;
}

/** How a field can be compared, the most usual way first. */
export function comparisonsFor(
  field: RuleField | undefined,
  comparisons: readonly RuleComparison[],
): readonly RuleComparison[] {
  return field
    ? comparisons.filter(({ types }) => types.includes(field.type))
    : [];
}

/**
 * A line about a field. What `before` said stays as far as it still makes
 * sense, so nobody types an amount again after picking another field.
 */
export function ruleAbout(
  field: RuleField,
  comparisons: readonly RuleComparison[],
  before?: Partial<Rule>,
): Rule {
  const possible = comparisonsFor(field, comparisons);
  const comparison =
    possible.find(({ value }) => value === before?.comparison) ?? possible[0];
  const rule = { field: field.name, comparison: comparison?.value ?? '' };
  if (!comparison || comparison.isAlone) return rule;
  const { options = [] } = field;
  const known = before?.value;
  switch (comparison.takes ?? field.type) {
    case 'number':
      return { ...rule, value: typeof known === 'number' ? known : 0 };
    case 'choice':
      return {
        ...rule,
        value: options.some(({ value }) => value === known)
          ? known
          : (options[0]?.value ?? ''),
      };
    default:
      return { ...rule, value: typeof known === 'string' ? known : '' };
  }
}

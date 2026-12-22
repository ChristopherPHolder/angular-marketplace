import {
  FlowValue,
  FlowValueAnswer,
  FlowValueType,
  FlowValues,
} from './flow-values';

/** One line of a condition: `total` is more than 500. */
export interface FlowRule {
  readonly field: string;
  readonly is: FlowOperator;
  readonly value?: FlowValueAnswer;
}

export interface FlowConditions {
  /** Whether every line has to be true, or only one of them. */
  readonly match: 'all' | 'any';
  readonly rules: readonly FlowRule[];
}

export type FlowOperator =
  | 'equal'
  | 'different'
  | 'more'
  | 'less'
  | 'contains'
  | 'missing'
  | 'yes'
  | 'no'
  | 'older'
  | 'newer';

interface OperatorOption {
  readonly value: FlowOperator;
  readonly label: string;
  readonly types: readonly FlowValueType[];
  /** Such as "is missing", which compares with nothing. */
  readonly isAlone?: boolean;
}

export const OPERATORS: readonly OperatorOption[] = [
  { value: 'more', label: 'is more than', types: ['number', 'money'] },
  { value: 'less', label: 'is less than', types: ['number', 'money'] },
  { value: 'equal', label: 'is', types: ['number', 'money', 'text', 'choice'] },
  {
    value: 'different',
    label: 'is not',
    types: ['number', 'money', 'text', 'choice'],
  },
  { value: 'contains', label: 'contains', types: ['text'] },
  { value: 'yes', label: 'is true', types: ['yes-no'], isAlone: true },
  { value: 'no', label: 'is not true', types: ['yes-no'], isAlone: true },
  { value: 'older', label: 'is more days ago than', types: ['date'] },
  { value: 'newer', label: 'is fewer days ago than', types: ['date'] },
  {
    value: 'missing',
    label: 'is missing',
    types: ['text', 'date'],
    isAlone: true,
  },
];

/** How a value can be compared, the most usual one first. */
export function operatorsFor(type: FlowValueType): readonly OperatorOption[] {
  return OPERATORS.filter(({ types }) => types.includes(type));
}

export function operatorOf(name: FlowOperator): OperatorOption | undefined {
  return OPERATORS.find(({ value }) => value === name);
}

/** What a condition starts with, or a line somebody adds. */
export function newRule({ name, type, options = [] }: FlowValue): FlowRule {
  const { value: is, isAlone } = operatorsFor(type)[0];
  if (isAlone) return { field: name, is };
  if (options.length) return { field: name, is, value: options[0].value };
  return { field: name, is, value: type === 'text' ? '' : 0 };
}

/** Reads the settings of a condition. Lines without a field or a comparison are left out. */
export function readConditions({
  match,
  rules,
}: Readonly<Record<string, unknown>>): FlowConditions {
  const all = Array.isArray(rules)
    ? (rules as readonly Partial<FlowRule>[])
    : [];
  return {
    match: match === 'any' ? 'any' : 'all',
    rules: all.filter(
      (rule): rule is FlowRule =>
        typeof rule?.field === 'string' &&
        OPERATORS.some(({ value }) => value === rule.is),
    ),
  };
}

/** Without a line, nothing is true: a workflow never goes on by accident. */
export function areMet(
  { match, rules }: FlowConditions,
  values: FlowValues,
  now = new Date(),
): boolean {
  if (!rules.length) return false;
  return match === 'any'
    ? rules.some((rule) => isMet(rule, values, now))
    : rules.every((rule) => isMet(rule, values, now));
}

/** What isn't known is missing and different, and nothing else. */
export function isMet(
  { field, is, value }: FlowRule,
  values: FlowValues,
  now = new Date(),
): boolean {
  const known = Object.hasOwn(values, field) ? values[field] : undefined;
  if (known === undefined || known === '') {
    return is === 'missing' || is === 'different' || is === 'no';
  }
  switch (is) {
    case 'missing':
      return false;
    case 'yes':
      return known === true;
    case 'no':
      return known !== true;
    case 'more':
      return Number(known) > Number(value);
    case 'less':
      return Number(known) < Number(value);
    case 'equal':
      return plain(known) === plain(value);
    case 'different':
      return plain(known) !== plain(value);
    case 'contains':
      return plain(value) !== '' && plain(known).includes(plain(value));
    case 'older':
      return daysAgo(known, now) > Number(value);
    case 'newer':
      return daysAgo(known, now) < Number(value);
  }
}

/** People don't think about capitals when they write a rule. */
const plain = (value: unknown) =>
  String(value ?? '')
    .trim()
    .toLocaleLowerCase('en');
/** `NaN` for what is no day, which is neither more nor less than anything. */
const daysAgo = (value: FlowValueAnswer, now: Date) =>
  (now.getTime() - Date.parse(String(value))) / 86_400_000;

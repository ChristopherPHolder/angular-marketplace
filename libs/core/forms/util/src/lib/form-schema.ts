import type { RowColumn } from './rows';

/** How a field is filled in. `custom` is drawn by whoever shows the form. */
export type FieldType =
  | 'text'
  | 'long-text'
  | 'number'
  | 'date'
  | 'time'
  | 'email'
  | 'phone'
  | 'link'
  | 'password'
  | 'yes-no'
  | 'choice'
  | 'choices'
  /** A number on a line from `min` to `max`, such as how likely something is. */
  | 'scale'
  /** All options, in the order somebody puts them. */
  | 'ranking'
  | 'rows'
  | 'group'
  | 'custom';

export interface FieldOption {
  readonly value: string;
  readonly label: string;
}

export interface ReadMore {
  /** The page in this market. */
  readonly path: string;
  /** The question with the link in brackets, such as `I agree to the [terms]`. */
  readonly label: string;
}

/** One question in a form. Data only, so it can come from the configuration. */
export interface FieldSchema {
  readonly name: string;
  readonly label: string;
  readonly type: FieldType;
  /** For `yes-no` it means it has to be ticked, such as agreeing to the terms. */
  readonly required?: boolean;
  /** The lowest number, the earliest date, the shortest text or the fewest choices. */
  readonly min?: number | string;
  readonly max?: number | string;
  readonly options?: readonly FieldOption[];
  /** What every line of `rows` asks. The answer has one text per line, see `rowOf()`. */
  readonly columns?: readonly RowColumn[];
  /** How many lines `rows` may have, or how many times a `group` is asked. */
  readonly most?: number;
  /** What a `group` asks each time, such as the name and birthday of every passenger. */
  readonly fields?: readonly FieldSchema[];
  /** How often a `group` is asked at least. */
  readonly least?: number;
  /** What one of a `group` is called, such as `Passenger {number}`. */
  readonly title?: string;
  /** On the button for one more of a `group`, such as `Add a passenger`. */
  readonly addLabel?: string;
  readonly help?: string;
  /** What to read before ticking a `yes-no`, such as the terms. Opens in a new tab. */
  readonly readMore?: ReadMore;
  /** Shown after the input, such as `m²`. */
  readonly unit?: string;
  /** What the two ends of a `scale` mean, such as "Not at all" and "Very". */
  readonly ends?: readonly [low: string, high: string];
  /** What the browser may fill in, such as `street-address`. */
  readonly autocomplete?: string;
}

export interface FormSchema {
  readonly fields: readonly FieldSchema[];
}

/** By the field's name. */
export type FormValues = Readonly<Record<string, unknown>>;

/** For options whose label is their value. */
export function toOptions(values: readonly string[]): FieldOption[] {
  return values.map((value) => ({ value, label: value }));
}

/**
 * What a form starts with. Every field is there, because signal forms only
 * know fields that exist in their model. Unknown values are left out.
 */
export function startingValues(
  { fields }: FormSchema,
  known: FormValues = {},
): Record<string, unknown> {
  return Object.fromEntries(
    fields.map((field) => [
      field.name,
      startingValue(field, known[field.name]),
    ]),
  );
}

function startingValue(field: FieldSchema, known: unknown): unknown {
  if (field.type !== 'group') return known ?? emptyValue(field);
  const { fields = [], least = 0 } = field;
  const groups = Array.isArray(known) ? (known as readonly FormValues[]) : [];
  return Array.from({ length: Math.max(groups.length, least) }, (_, index) =>
    startingValues({ fields }, groups[index]),
  );
}

function emptyValue({ type }: FieldSchema): unknown {
  switch (type) {
    case 'yes-no':
      return false;
    case 'choices':
    case 'ranking':
    case 'rows':
      return [];
    case 'number':
    case 'scale':
    case 'custom':
      return null;
    default:
      return '';
  }
}

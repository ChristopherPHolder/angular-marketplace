import { FieldSchema, FormSchema, FormValues } from './form-schema';
import { RowColumn, cellsOf } from './rows';

/** Something the person has to correct. Fits where signal forms expect a `ValidationError`. */
export interface FieldProblem {
  /** The name of the field. In a `group` it is `passengers.1.name`, for the second one. */
  readonly field: string;
  readonly kind: 'required' | 'min' | 'max' | 'format' | 'option' | 'server';
  /** Ready to read, in English. */
  readonly message: string;
  /** The same with placeholders, to look up a translation: `Choose {min} or more`. */
  readonly text: string;
  readonly values: Readonly<Record<string, string | number>>;
}

const FORMATS: Partial<Record<FieldSchema['type'], [RegExp, string]>> = {
  email: [
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    'Write an email address like name@example.com',
  ],
  phone: [/^\+?[\d\s().-]{6,20}$/, 'Write a phone number with digits only'],
  link: [
    /^https?:\/\/[^\s/$.?#].\S*$/i,
    'Write a full address that starts with https://',
  ],
  date: [/^\d{4}-\d{2}-\d{2}$/, 'Choose a date'],
  time: [/^\d{2}:\d{2}/, 'Choose a time'],
};

/** What is wrong with the answers, in the order of the fields. One problem per field at most. */
export function validate(
  { fields }: FormSchema,
  values: FormValues,
): FieldProblem[] {
  return fields.flatMap((field) => {
    const value = values[field.name];
    return validateField(field, value) ?? validateGroups(field, value);
  });
}

function validateGroups(
  { name, type, fields = [] }: FieldSchema,
  value: unknown,
): FieldProblem[] {
  if (type !== 'group' || !Array.isArray(value)) return [];
  return (value as readonly FormValues[]).flatMap((group, index) =>
    validate({ fields }, group).map((problem) => ({
      ...problem,
      field: `${name}.${index}.${problem.field}`,
    })),
  );
}

export function validateField(
  field: FieldSchema,
  value: unknown,
): FieldProblem | undefined {
  if (field.type === 'group') return checkCount(field, value);
  if (isEmpty(value) || (field.type === 'yes-no' && value === false)) {
    return field.required
      ? problem(field, 'required', requiredText(field))
      : undefined;
  }
  if (field.type === 'rows') return checkRows(field, value as string[]);
  const [format, text] = FORMATS[field.type] ?? [];
  if (format && text && !format.test(String(value))) {
    return problem(field, 'format', text);
  }
  return checkOptions(field, value) ?? checkLimits(field, value);
}

/** Zero and "no" are answers; an empty text or list isn't. */
export function isEmpty(value: unknown): boolean {
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return value === undefined || value === null || Number.isNaN(value);
}

/** For problems only the backend can find, such as a name that is taken. */
export function serverProblem(field: string, text: string): FieldProblem {
  return { field, kind: 'server', text, values: {}, message: text };
}

function requiredText({ type }: FieldSchema): string {
  if (type === 'yes-no') return 'Tick this to continue';
  if (type === 'ranking') return 'Put these in order';
  return ['choice', 'choices', 'scale'].includes(type)
    ? 'Choose an option'
    : 'Fill this in';
}

function checkOptions({ name, type, options }: FieldSchema, value: unknown) {
  if (!options || !['choice', 'choices', 'ranking'].includes(type)) {
    return undefined;
  }
  const known = new Set(options.map((option) => option.value));
  const chosen = Array.isArray(value) ? value : [value];
  return chosen.every((one) => known.has(one))
    ? undefined
    : problem({ name }, 'option', 'Choose one of the options');
}

function checkCount(field: FieldSchema, value: unknown) {
  const { required, least = required ? 1 : 0, most = Infinity } = field;
  const count = Array.isArray(value) ? value.length : 0;
  if (count < least) {
    return problem(field, 'min', 'Add {min} or more', { min: least });
  }
  if (count > most) {
    return problem(field, 'max', 'Keep to {max} or fewer', { max: most });
  }
  return undefined;
}

/** The first thing wrong in any line. People read which line it is. */
function checkRows(
  field: FieldSchema,
  rows: readonly string[],
): FieldProblem | undefined {
  const { columns = [], most } = field;
  if (most !== undefined && rows.length > most) {
    return problem(field, 'max', 'Keep to {max} lines or fewer', { max: most });
  }
  for (const [index, row] of rows.entries()) {
    const cells = cellsOf(row, columns);
    for (const [position, column] of columns.entries()) {
      const found = checkCell(column, cells[position]);
      if (found) return problem(field, ...found, { line: index + 1 });
    }
  }
  return undefined;
}

function checkCell(
  { type, required, options }: RowColumn,
  cell: string,
): [FieldProblem['kind'], string] | undefined {
  if (!cell) {
    // Not ticked is an answer too.
    return required && type !== 'yes-no'
      ? ['required', 'Something is missing in line {line}']
      : undefined;
  }
  if (options && !options.some(({ value }) => value === cell)) {
    return ['option', 'Choose one of the options in line {line}'];
  }
  if (type === 'number' && !Number.isFinite(Number(cell))) {
    return ['format', 'Enter a number in line {line}'];
  }
  if (type === 'date' && !FORMATS.date?.[0].test(cell)) {
    return ['format', 'Choose a date in line {line}'];
  }
  return undefined;
}

function checkLimits(field: FieldSchema, value: unknown) {
  const { type, min, max } = field;
  if (['custom', 'yes-no', 'choice', 'ranking'].includes(type)) return;
  const [size, tooLow, tooHigh] = measure(type, value);
  // Dates and times are compared as text: 2026-03-09 comes before 2026-04-01.
  if (min !== undefined && size < min)
    return problem(field, 'min', tooLow, { min });
  if (max !== undefined && size > max)
    return problem(field, 'max', tooHigh, { max });
  return;
}

function measure(
  type: FieldSchema['type'],
  value: unknown,
): [number | string, string, string] {
  switch (type) {
    case 'number':
    case 'scale':
      return [Number(value), 'Enter {min} or more', 'Enter {max} or less'];
    case 'date':
    case 'time':
      return [
        String(value),
        'Choose {min} or later',
        'Choose {max} or earlier',
      ];
    case 'choices':
      return [
        (value as unknown[]).length,
        'Choose {min} or more',
        'Choose {max} or fewer',
      ];
    default:
      return [
        String(value).trim().length,
        'Write at least {min} characters',
        'Write at most {max} characters',
      ];
  }
}

function problem(
  { name }: Pick<FieldSchema, 'name'>,
  kind: FieldProblem['kind'],
  text: string,
  values: FieldProblem['values'] = {},
): FieldProblem {
  const message = text.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key]),
  );
  return { field: name, kind, text, values, message };
}

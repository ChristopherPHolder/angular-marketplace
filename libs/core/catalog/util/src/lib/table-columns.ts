import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { FieldOption, RowColumn } from '@marketplace/core/forms/util';
import { textIn, textsIn } from './attribute-values';

const TYPES: readonly RowColumn['type'][] = [
  'text',
  'number',
  'date',
  'yes-no',
];

/**
 * The columns of an attribute of type `table`, as the market wrote them into its
 * settings: `{ columns: [{ label: 'Day', type: 'date' }], most: 12 }`. Without
 * any there is one, with the name of the attribute.
 */
export function columnsOf({
  label,
  settings,
}: Pick<AttributeDefinition, 'label' | 'settings'>): readonly RowColumn[] {
  const written = settings?.['columns'];
  const columns = Array.isArray(written)
    ? written.map(columnIn).filter((column) => column !== undefined)
    : [];
  return columns.length
    ? columns.map((column, index) => withOwnName(column, index, columns))
    : [{ name: 'line', label, type: 'text' }];
}

/** How many lines sellers can add, when the market set a limit. */
export function mostLinesOf({
  settings,
}: Pick<AttributeDefinition, 'settings'>): number | undefined {
  const most = Number(settings?.['most']);
  return Number.isInteger(most) && most > 0 ? most : undefined;
}

function columnIn(written: unknown): RowColumn | undefined {
  const { name, label, type, unit, options, required } = Object(
    written,
  ) as Record<string, unknown>;
  const title = textIn(label);
  if (!title) return undefined;
  const measuredIn = textIn(unit);
  const choices = Array.isArray(options) ? options.flatMap(optionsIn) : [];
  return {
    name: textIn(name) ?? title.toLowerCase().replace(/[^\p{L}\d]+/gu, '-'),
    label: title,
    type: TYPES.find((one) => one === type) ?? 'text',
    ...(measuredIn ? { unit: measuredIn } : {}),
    ...(choices.length ? { options: choices } : {}),
    ...(required === true ? { required } : {}),
  };
}

/** `'Fat'`, or `{ value: 'fat', label: 'Fat' }`. */
function optionsIn(written: unknown): FieldOption[] {
  const { value, label } = Object(written) as Record<string, unknown>;
  const [word = textIn(value)] = textsIn(written);
  return word ? [{ value: word, label: textIn(label) ?? word }] : [];
}

/** Two columns of one name would get into each other's way in a form. */
function withOwnName(
  column: RowColumn,
  index: number,
  all: readonly RowColumn[],
): RowColumn {
  const isTaken = all.slice(0, index).some(({ name }) => name === column.name);
  return isTaken ? { ...column, name: `${column.name}-${index + 1}` } : column;
}

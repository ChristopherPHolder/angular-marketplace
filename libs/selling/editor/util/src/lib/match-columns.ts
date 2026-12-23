import type {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import { EMPTY_EDITOR, EditorValues } from './editor-values';
import { ImportTable, readAmount } from './import-table';

/** Something a column can fill in. */
export interface ImportField {
  /** `title`, or `attributes.rooms` for a question of the market. */
  readonly name: string;
  readonly label: string;
  readonly type: 'text' | 'number' | 'date' | 'yes-no' | 'choice';
  readonly options?: readonly string[];
  readonly isNeeded: boolean;
  /** What others call it, in small letters. */
  readonly alsoCalled: readonly string[];
}

const BASICS: readonly ImportField[] = [
  {
    name: 'title',
    label: 'Name',
    type: 'text',
    isNeeded: true,
    alsoCalled: [
      'title',
      'product',
      'item',
      'titel',
      'bezeichnung',
      'nombre',
      'título',
    ],
  },
  {
    name: 'amount',
    label: 'Price',
    type: 'number',
    isNeeded: true,
    alsoCalled: ['amount', 'cost', 'preis', 'precio'],
  },
  {
    name: 'quantity',
    label: 'How many',
    type: 'number',
    isNeeded: false,
    alsoCalled: ['quantity', 'stock', 'qty', 'menge', 'bestand', 'cantidad'],
  },
  {
    name: 'description',
    label: 'Description',
    type: 'text',
    isNeeded: false,
    alsoCalled: ['text', 'details', 'beschreibung', 'descripción'],
  },
  {
    name: 'pictures',
    label: 'Address of a photo',
    type: 'text',
    isNeeded: false,
    alsoCalled: [
      'image',
      'photo',
      'picture',
      'image url',
      'bild',
      'foto',
      'imagen',
    ],
  },
];

const PLAIN: Readonly<Record<string, ImportField['type']>> = {
  text: 'text',
  number: 'number',
  date: 'date',
  'yes-or-no': 'yes-no',
  'single-choice': 'choice',
};

const isPlain = ({ type, settings }: AttributeDefinition) =>
  type in PLAIN && !settings?.['own'];

/** What a table can fill in for this kind of listing. Photos of floor plans don't fit into a cell. */
export function importFieldsOf(type: ListingType): readonly ImportField[] {
  return [
    ...BASICS,
    ...type.attributes.filter(isPlain).map(
      (one): ImportField => ({
        name: `attributes.${one.name}`,
        label: one.label,
        type: PLAIN[one.type],
        options: one.options,
        isNeeded: one.required ?? false,
        alsoCalled: [one.name],
      }),
    ),
  ];
}

/** By the name of the field: which column has it. */
export type ColumnMatch = Readonly<Record<string, string>>;

const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[_\-./]+/g, ' ')
    .trim();

/** A first guess. The same name wins over one that only contains it, and no column counts twice. */
export function matchColumns(
  columns: readonly string[],
  fields: readonly ImportField[],
): ColumnMatch {
  const free = new Set(columns);
  const match: Record<string, string> = {};
  const take = (
    fits: (column: string, names: readonly string[]) => boolean,
  ) => {
    for (const { name, label, alsoCalled } of fields) {
      if (match[name]) continue;
      const names = [plain(label), ...alsoCalled];
      const found = [...free].find((column) => fits(plain(column), names));
      if (!found) continue;
      match[name] = found;
      free.delete(found);
    }
  };
  take((column, names) => names.includes(column));
  take((column, names) =>
    names.some((name) => name.length > 3 && column.includes(name)),
  );
  return match;
}

/** One line of the table on its way to become a listing. */
export interface ImportRow {
  /** As in the file, from 1. */
  readonly line: number;
  /** By the name of the field, as text until it is right. */
  readonly cells: Readonly<Record<string, string>>;
}

export function toImportRows(
  { columns, rows }: ImportTable,
  match: ColumnMatch,
): readonly ImportRow[] {
  const places = Object.entries(match).map(
    ([name, column]) => [name, columns.indexOf(column)] as const,
  );
  return rows.map((row, index) => ({
    line: index + 1,
    cells: Object.fromEntries(
      places.map(([name, place]) => [name, row[place] ?? '']),
    ),
  }));
}

const YES = ['yes', 'true', 'x', '1', 'ja', 'sí', 'si'];
const NO = ['no', 'false', '0', '', 'nein'];

const optionIn = (options: readonly string[] | undefined, text: string) =>
  options?.find((one) => one.toLowerCase() === text.toLowerCase());

/** What is wrong with one cell, in English. Undefined when it is fine. */
export function problemIn(
  { type, options, isNeeded }: ImportField,
  cell = '',
): string | undefined {
  const text = cell.trim();
  if (!text) return isNeeded ? 'This can’t be empty' : undefined;
  switch (type) {
    case 'number': {
      const amount = readAmount(text);
      if (amount === undefined) return 'This isn’t a number';
      return amount < 0 ? 'This can’t be less than 0' : undefined;
    }
    case 'date':
      return Number.isNaN(Date.parse(text))
        ? 'Write the day like 2026-12-31'
        : undefined;
    case 'yes-no':
      return [...YES, ...NO].includes(text.toLowerCase())
        ? undefined
        : 'Write yes or no';
    case 'choice':
      return optionIn(options, text)
        ? undefined
        : 'This isn’t one of the answers';
    default:
      return undefined;
  }
}

export interface ImportProblem {
  readonly line: number;
  readonly field: string;
  readonly text: string;
}

export function problemsIn(
  rows: readonly ImportRow[],
  fields: readonly ImportField[],
): readonly ImportProblem[] {
  return rows.flatMap(({ line, cells }) =>
    fields.flatMap((field) => {
      const text = problemIn(field, cells[field.name]);
      return text ? [{ line, field: field.name, text }] : [];
    }),
  );
}

/** Puts the same new word into every cell that has the same wrong one. */
export function repairAll(
  rows: readonly ImportRow[],
  {
    field,
    from,
    to,
  }: { readonly field: string; readonly from: string; readonly to: string },
): readonly ImportRow[] {
  return rows.map((row) =>
    (row.cells[field] ?? '') === from
      ? { ...row, cells: { ...row.cells, [field]: to } }
      : row,
  );
}

function valueOf({ type, options }: ImportField, cell: string): unknown {
  const text = cell.trim();
  if (!text) return undefined;
  if (type === 'number') return readAmount(text);
  if (type === 'yes-no') return YES.includes(text.toLowerCase());
  if (type === 'choice') return optionIn(options, text);
  return text;
}

/** What the editor would have after somebody typed this line in. */
export function toEditorValues(
  { cells }: ImportRow,
  fields: readonly ImportField[],
  start: Partial<EditorValues>,
): EditorValues {
  const value = (name: string) => {
    const field = fields.find((one) => one.name === name);
    return field && valueOf(field, cells[name] ?? '');
  };
  const attributes = Object.fromEntries(
    fields.flatMap(({ name }) => {
      const [, own] = name.split('attributes.');
      const said = own && value(name);
      return own && said !== undefined ? [[own, said]] : [];
    }),
  );
  const photo = value('pictures');
  const title = String(value('title') ?? '');
  return {
    ...EMPTY_EDITOR,
    ...start,
    title,
    description: String(value('description') ?? ''),
    amount: Number(value('amount') ?? 0),
    quantity: Number(value('quantity') ?? 1),
    pictures: photo
      ? [{ src: String(photo), alt: title, width: 1200, height: 900 }]
      : [],
    attributes,
  };
}

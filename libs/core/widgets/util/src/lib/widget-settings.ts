import {
  FieldSchema,
  FormSchema,
  FormValues,
  RowColumn,
  cellsOf,
  rowOf,
} from '@marketplace/core/forms/util';
import { Options } from '@marketplace/core/configuration/util';

/** What stands between several values in one cell. */
const BETWEEN = ';';

/** One column of an option with several lines, each an object with these names. */
export interface SettingsColumn extends RowColumn {
  /** Whether it holds several texts: `Small; Large`. */
  readonly isList?: boolean;
}

/**
 * What the studio asks about one option. A `long-text` for several texts has
 * one per line, and `rows` are for a list of objects.
 */
export interface SettingsField<O extends object> extends FieldSchema {
  readonly name: keyof O & string;
  readonly columns?: readonly SettingsColumn[];
}

/** The questions of the studio about a widget, and how answers become options. */
export interface WidgetSettings {
  readonly schema: FormSchema;
  /** What the form starts with, for the options of a placement. */
  readonly toAnswers: (options: Options) => FormValues;
  /** What a placement keeps, for what the form sent. */
  readonly toOptions: (answers: FormValues) => Options;
}

/**
 * Describes what a market can choose about a widget. The studio shows it, no
 * widget brings a form of its own.
 *
 * @param read fills the gaps of what was chosen, as the widget itself does
 */
export function widgetSettings<O extends object>(
  read: (options?: Partial<O>) => O,
  fields: readonly SettingsField<O>[],
): WidgetSettings {
  const usual = read();
  const isSeveral = ({ name }: SettingsField<O>) => Array.isArray(usual[name]);
  return {
    schema: { fields: fields.map(needed) },
    toAnswers: (options) => {
      const chosen = read(options as Partial<O>);
      return Object.fromEntries(
        fields.map((field) => [
          field.name,
          isSeveral(field)
            ? answerFor(field, chosen[field.name] as readonly unknown[])
            : chosen[field.name],
        ]),
      );
    },
    toOptions: (answers) =>
      Object.fromEntries(
        fields.map((field) => [
          field.name,
          isSeveral(field)
            ? listFrom(field, answers[field.name])
            : answers[field.name],
        ]),
      ),
  };
}

/** The questions about another widget, answered the way a preset of it does. */
export const withPreset = (
  settings: WidgetSettings,
  preset: Options,
): WidgetSettings => ({
  ...settings,
  toAnswers: (options) => settings.toAnswers({ ...preset, ...options }),
});

/** A widget can't do without a number or a choice. A text may be left out. */
const needed = <F extends FieldSchema>(field: F): F =>
  field.type === 'number' || field.type === 'choice'
    ? { required: true, ...field }
    : field;

function answerFor<O extends object>(
  { columns }: SettingsField<O>,
  list: readonly unknown[],
): unknown {
  if (!columns) return list.join('\n');
  return (list as readonly Readonly<Record<string, unknown>>[]).map((item) =>
    rowOf(columns.map((column) => cellFor(column, item[column.name]))),
  );
}

function listFrom<O extends object>(
  { columns }: SettingsField<O>,
  answer: unknown,
): readonly unknown[] {
  if (!columns) return textsIn(String(answer ?? ''), '\n');
  return ((answer ?? []) as readonly string[]).map((row) => {
    const cells = cellsOf(row, columns);
    return Object.fromEntries(
      columns
        // What nobody has to say is missing, and not empty.
        .filter(({ required }, index) => required || cells[index])
        .map((column) => [
          column.name,
          valueOf(column, cells[columns.indexOf(column)]),
        ]),
    );
  });
}

function cellFor({ type, isList }: SettingsColumn, value: unknown): string {
  if (type === 'yes-no') return value ? 'yes' : 'no';
  if (isList) return (value as readonly string[]).join(`${BETWEEN} `);
  return String(value ?? '');
}

function valueOf({ type, isList }: SettingsColumn, cell: string): unknown {
  if (isList) return textsIn(cell, BETWEEN);
  switch (type) {
    case 'number':
      return Number(cell);
    case 'yes-no':
      return cell === 'yes';
    default:
      return cell;
  }
}

const textsIn = (text: string, between: string): readonly string[] =>
  text
    .split(between)
    .map((part) => part.trim())
    .filter(Boolean);

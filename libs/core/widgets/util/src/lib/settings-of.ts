import {
  OptionField,
  OptionsDeclaration,
} from '@marketplace/core/configuration/util';
import {
  SettingsColumn,
  SettingsField,
  WidgetSettings,
  widgetSettings,
} from './widget-settings';

type Question = Omit<SettingsField<object>, 'name'>;

/**
 * What the studio asks about a widget that declares its options:
 *
 * ```ts
 * export const LEVEL = defineOptions({ most: wholeNumber({ … }, 'Most') });
 * export const levelSettings = settingsOf(LEVEL);
 * ```
 *
 * Lists become a table to fill in, so what is in them can't hold lists again.
 */
export function settingsOf<T extends object>({
  fields,
  read,
}: OptionsDeclaration<T>): WidgetSettings {
  return widgetSettings<T>(
    (options) => read({ ...options }),
    Object.entries(fields).map(([name, field]) => ({
      ...questionFor(field),
      name: name as keyof T & string,
    })),
  );
}

function questionFor(field: OptionField): Question {
  const { label } = field;
  switch (field.kind) {
    case 'choice':
      return { label, type: 'choice', options: field.choices };
    case 'number':
      return { label, type: 'number', min: field.min, max: field.max };
    case 'yes-no':
      return { label, type: 'yes-no' };
    case 'text':
      return { label, type: 'text' };
    case 'texts':
      return { label, type: 'long-text', help: 'One per line' };
    case 'list':
      return { label, type: 'rows', columns: columnsFor(field.item) };
  }
}

const columnsFor = ({ fields }: OptionsDeclaration): SettingsColumn[] =>
  Object.entries(fields).map(([name, field]) => ({
    name,
    ...columnFor(field),
  }));

function columnFor(field: OptionField): Omit<SettingsColumn, 'name'> {
  const { label } = field;
  switch (field.kind) {
    case 'choice':
      return { label, type: 'text', options: field.choices, required: true };
    case 'number':
      return { label, type: 'number', required: true };
    case 'yes-no':
      return { label, type: 'yes-no', required: true };
    case 'texts':
      return { label, type: 'text', isList: true };
    case 'text':
      return { label, type: 'text' };
    case 'list':
      throw new Error(`"${label}" is a list inside a list`);
  }
}

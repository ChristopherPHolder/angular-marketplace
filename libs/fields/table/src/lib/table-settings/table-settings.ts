import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import {
  AttributeDefinition,
  columnsOf,
  rowsIn,
} from '@marketplace/core/catalog/util';
import { Options } from '@marketplace/core/configuration/util';
import { RowsControl } from '@marketplace/core/forms/ui';
import { RowColumn, rowOf } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Table in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-table-settings',
  imports: [RowsControl, Switch, TextPipe],
  templateUrl: './table-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class TableSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  /** What there is to say about a column, which makes a small table itself. */
  protected readonly asked = computed<readonly RowColumn[]>(() => [
    { name: 'label', label: 'Name', type: 'text', required: true },
    {
      name: 'type',
      label: 'What goes in it',
      type: 'text',
      options: [
        { value: 'text', label: 'A few words' },
        { value: 'number', label: 'Any number' },
        { value: 'date', label: 'A day' },
        { value: 'yes-no', label: 'Yes or no' },
      ],
    },
    { name: 'unit', label: 'Unit', type: 'text' },
    { name: 'options', label: 'Choices, with commas between', type: 'text' },
    { name: 'required', label: 'Required', type: 'yes-no' },
  ]);
  /** Stays as it was typed for as long as it means the same. */
  protected readonly written = linkedSignal<
    readonly RowColumn[],
    readonly string[]
  >({
    source: () => columnsOf(this.settings()),
    computation: (columns, previous) =>
      previous && isSame(columnsIn(previous.value), columns)
        ? previous.value
        : columns.map(rowOfColumn),
  });

  protected write(rows: readonly string[]): void {
    this.written.set(rows);
    this.setOwn({ columns: columnsIn(rows) });
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }

  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
  }
}

function rowOfColumn({ label, type, unit, options, required }: RowColumn) {
  const choices = options?.map(({ value }) => value).join(', ');
  return rowOf([label, type, unit ?? '', choices ?? '', required ? 'yes' : '']);
}

function columnsIn(rows: readonly string[]): readonly RowColumn[] {
  const columns = rowsIn(rows).map(
    ([label, type, unit, options, required]) => ({
      label,
      type,
      unit,
      options: (options ?? '').split(',').filter((option) => option.trim()),
      required: required === 'yes',
    }),
  );
  return columnsOf({ label: '', settings: { columns } });
}

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

/** Anything but an attribute isn't a version of the settings. */
function readDraft(value: unknown): Partial<AttributeDefinition> {
  const isAttribute =
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    'label' in value &&
    'type' in value;
  return isAttribute ? (value as Partial<AttributeDefinition>) : {};
}

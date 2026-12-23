import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  AnyRecord,
  RecordColumn,
  RecordKind,
  fieldOf,
} from '@marketplace/records/parts/util';
import { Money } from '@marketplace/toolkit/money';
import { RecordView } from '../record-view/record-view';

/** Records of any kind below each other, with the columns that say most about them. */
@Component({
  selector: 'records-record-table',
  imports: [Link, MarketLink, RecordView, Table, TableContainer, TextPipe],
  templateUrl: './record-table.html',
  styles: 'tbody th { font-weight: 600; text-align: start; }',
})
export class RecordTable {
  private readonly texts = inject(Texts);

  readonly kind = input.required<RecordKind>();
  readonly records = input.required<readonly AnyRecord[]>();
  /** What they are together, for people who can’t see them. */
  readonly label = input.required<string>();
  /** The page about one of them, without its id. */
  readonly link = input<string>();

  protected readonly rows = computed(() => {
    const { data, views } = this.kind();
    return this.records().map((record) => ({
      id: record.id,
      title: data.titleOf(record),
      shown: { [views.input]: record },
      cells: data.columns.map((column) => {
        const value = fieldOf(record, column.name);
        return {
          name: column.name,
          isStatus: column.kind === 'status',
          day: column.kind === 'date' ? (value as string) : undefined,
          text: value === undefined ? '–' : this.write(column, value),
        };
      }),
    }));
  });

  /** The kind of a column says what its values are. */
  private write({ name, kind, measure }: RecordColumn, value: unknown): string {
    switch (kind) {
      case 'choice':
      case 'status': {
        const choices = this.kind().data.choices[name] ?? [];
        const choice = choices.find((one) => one.value === value);
        return this.texts.text(choice?.label ?? String(value));
      }
      case 'money':
        return this.texts.money(value as Money);
      case 'date':
        return this.texts.date(value as string);
      case 'number':
        return this.texts.number(
          value as number,
          measure ? { style: 'unit', unit: measure, unitDisplay: 'long' } : {},
        );
      case 'percentage':
        return this.texts.number((value as number) / 100, {
          style: 'percent',
          maximumFractionDigits: 1,
        });
      case 'rating':
        return `${this.texts.number(value as number)} / 5`;
      case 'flag':
        return this.texts.text(value ? 'Yes' : 'No');
      case 'text':
        return String(value);
    }
  }
}

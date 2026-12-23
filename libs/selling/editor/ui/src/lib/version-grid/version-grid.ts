import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  DataGrid,
  GridChange,
  GridColumn,
} from '@marketplace/design-system/data-grid';
import { Version, Versions } from '@marketplace/selling/editor/util';

interface Row {
  readonly name: string;
  readonly left: number;
  readonly amount: number | null;
  /** Counted from 1, the way people count. */
  readonly picture: string;
  readonly version: Version;
}

/** Every version in a line of its own: how many, for how much, and which photo shows it. */
@Component({
  selector: 'selling-version-grid',
  imports: [DataGrid, TextPipe],
  template: `<ds-data-grid
    height="24rem"
    [label]="'Versions' | text"
    [columns]="columns()"
    [rows]="rows()"
    [rowId]="idOf"
    [emptyText]="'Nothing here yet' | text"
    [help]="
      'Arrow keys go from cell to cell. Enter or typing writes in one.' | text
    "
    (changed)="write($event)"
  />`,
})
export class VersionGrid {
  private readonly texts = inject(Texts);

  readonly value = input.required<Versions>();
  readonly photos = input(0);
  readonly currency = input.required<string>();
  /** Those that are different now. */
  readonly changed = output<readonly Version[]>();

  protected readonly columns = computed((): readonly GridColumn[] => [
    {
      name: 'name',
      label: this.texts.text('Version'),
      readonly: true,
      width: 190,
    },
    {
      name: 'left',
      label: this.texts.text('How many'),
      type: 'number',
      width: 110,
    },
    {
      name: 'amount',
      label: this.texts.text('Own price in {currency}', {
        currency: this.currency(),
      }),
      type: 'number',
      width: 170,
    },
    {
      name: 'picture',
      label: this.texts.text('Photo'),
      type: 'choice',
      width: 130,
      options: [
        { value: '', label: '–' },
        ...Array.from({ length: this.photos() }, (_, index) => ({
          value: `${index}`,
          label: this.texts.text('Photo {number}', { number: index + 1 }),
        })),
      ],
    },
  ]);
  protected readonly rows = computed((): readonly Row[] =>
    this.value().versions.map((version) => ({
      name: version.values.join(', '),
      left: version.left,
      amount: version.amount ?? null,
      picture: version.picture === undefined ? '' : `${version.picture}`,
      version,
    })),
  );

  protected readonly idOf = ({ name }: Row) => name;

  protected write(changes: readonly GridChange<Row>[]): void {
    const changed = new Map<string, Version>();
    for (const { row, column, value } of changes) {
      const before = changed.get(row.name) ?? row.version;
      changed.set(row.name, { ...before, ...partOf(column, value) });
    }
    this.changed.emit([...changed.values()]);
  }
}

function partOf(column: string, value: unknown): Partial<Version> {
  const number = value === null || value === '' ? undefined : Number(value);
  switch (column) {
    case 'left':
      return { left: Math.max(0, Math.floor(number ?? 0)) };
    case 'amount':
      return { amount: number && number > 0 ? number : undefined };
    case 'picture':
      return { picture: number };
    default:
      return {};
  }
}

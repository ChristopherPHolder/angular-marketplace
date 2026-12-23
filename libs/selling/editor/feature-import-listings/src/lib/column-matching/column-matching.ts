import { Component, computed, inject, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Select } from '@marketplace/design-system/select';
import { Table } from '@marketplace/design-system/table';
import {
  ColumnMatch,
  ImportField,
  ImportTable,
} from '@marketplace/selling/editor/util';

const NONE = '';

/** Which column says what. We guess, and whoever brought the table knows. */
@Component({
  selector: 'selling-column-matching',
  imports: [Badge, Select, Table, TextPipe],
  template: `<div class="wide">
      <table dsTable>
        <thead>
          <tr>
            <th scope="col">{{ 'We need' | text }}</th>
            <th scope="col">{{ 'Your column' | text }}</th>
            <th scope="col">{{ 'For example' | text }}</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.field.name) {
            <tr>
              <th scope="row">
                {{ row.field.label | text }}
                @if (row.field.isNeeded && !row.column) {
                  <ds-badge tone="warning">{{ 'Needed' | text }}</ds-badge>
                }
              </th>
              <td>
                <select
                  dsSelect
                  [attr.aria-label]="
                    'Column for {field}'
                      | text: { field: row.field.label | text }
                  "
                  [options]="options()"
                  [value]="row.column"
                  (valueChange)="choose(row.field.name, $event)"
                ></select>
              </td>
              <td class="example">{{ row.example }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    @if (unused().length) {
      <p>
        {{ 'We leave out: {columns}' | text: { columns: unused().join(', ') } }}
      </p>
    }`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }
    .wide {
      overflow-x: auto;
    }
    select {
      min-inline-size: 12rem;
    }
    .example,
    p {
      color: var(--color-text-muted);
    }
    .example {
      max-inline-size: 16rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    p {
      margin: 0;
    }
  `,
})
export class ColumnMatching {
  private readonly texts = inject(Texts);

  readonly table = input.required<ImportTable>();
  readonly fields = input.required<readonly ImportField[]>();
  readonly match = model.required<ColumnMatch>();

  protected readonly options = computed(() => [
    { value: NONE, label: this.texts.text('Not in my table') },
    ...this.table().columns.map((name) => ({ value: name, label: name })),
  ]);
  protected readonly rows = computed(() => {
    const { columns, rows } = this.table();
    return this.fields().map((field) => {
      const column = this.match()[field.name] ?? NONE;
      const place = columns.indexOf(column);
      // The first one that says anything, as the first row may be half empty.
      const example = rows.find((row) => row[place])?.[place] ?? '';
      return { field, column, example };
    });
  });
  protected readonly unused = computed(() => {
    const used = Object.values(this.match());
    return this.table().columns.filter((name) => !used.includes(name));
  });

  /** A column says one thing, so whoever had it before gives it away. */
  protected choose(name: string, column: string): void {
    const others = Object.entries(this.match()).filter(
      ([field, taken]) => field !== name && taken !== column,
    );
    this.match.set(
      Object.fromEntries(column ? [...others, [name, column]] : others),
    );
  }
}

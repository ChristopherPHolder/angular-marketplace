import { Component, computed, inject, input, output } from '@angular/core';
import {
  FieldSchema,
  FormStep,
  FormValues,
  RowColumn,
  cellsOf,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';

/** Everything somebody answered, step by step, with a way back to each. */
@Component({
  selector: 'core-form-review',
  imports: [Button, TextPipe],
  templateUrl: './form-review.html',
  styleUrl: './form-review.scss',
})
export class FormReview {
  private readonly texts = inject(Texts);

  readonly steps = input.required<readonly FormStep[]>();
  readonly answers = input.required<FormValues>();
  /** The step somebody wants to change. */
  readonly changed = output<number>();

  protected readonly sections = computed(() =>
    this.steps().map(({ name, schema }) => ({
      name,
      lines: schema.fields.flatMap((field) => {
        const answer = this.said(this.answers()[field.name], field);
        return answer ? [{ label: field.label, answer }] : [];
      }),
    })),
  );

  private said(value: unknown, field: FieldSchema): string {
    if (value === undefined || value === null || value === '') return '';
    if (field.type === 'password') return '••••••';
    if (typeof value === 'boolean')
      return this.texts.text(value ? 'Yes' : 'No');
    if (field.type === 'rows') return this.saidInRows(value, field);
    if (field.type === 'group') return this.saidInGroups(value, field);
    if (Array.isArray(value)) {
      return value.map((one) => this.said(one, field)).join(', ');
    }
    if (field.type === 'date') return this.texts.date(String(value));
    if (typeof value === 'number') {
      return [this.texts.number(value), field.unit].filter(Boolean).join(' ');
    }
    const option = field.options?.find((one) => one.value === value);
    return option ? this.texts.text(option.label) : String(value);
  }

  /** `March 1, 2024, New brakes; April 2, 2024, Tyres` */
  private saidInRows(rows: unknown, { columns = [] }: FieldSchema): string {
    return (rows as readonly string[])
      .map((row) =>
        cellsOf(row, columns)
          .map((cell, index) => this.saidInCell(cell, columns[index]))
          .filter(Boolean)
          .join(', '),
      )
      .join('; ');
  }

  /** `Ida, March 1, 1990; Tom, April 2, 1988` */
  private saidInGroups(groups: unknown, { fields = [] }: FieldSchema): string {
    return (groups as readonly FormValues[])
      .map((group) =>
        fields
          .map((field) => this.said(group[field.name], field))
          .filter(Boolean)
          .join(', '),
      )
      .filter(Boolean)
      .join('; ');
  }

  private saidInCell(cell: string, { type, label, ...column }: RowColumn) {
    // "Yes" alone says nothing about what is meant.
    if (type === 'yes-no') return cell === 'yes' ? this.texts.text(label) : '';
    const isNumber = type === 'number' && cell && !column.options;
    const value = isNumber ? Number(cell) : cell;
    return this.said(value, { ...column, label, type });
  }
}

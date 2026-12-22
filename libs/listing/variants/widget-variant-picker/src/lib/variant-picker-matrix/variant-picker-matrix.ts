import { Component, computed, input, output } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Picked } from '@marketplace/interactions/picking-a-variant';
import { VariantPickerOptions } from '../variant-picker-options';
import { VariantPickerVariant } from '../variant-picker-variant';

/** A table of everything that goes together, to see at once what is left. */
@Component({
  selector: 'listing-variant-picker-matrix',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './variant-picker-matrix.html',
  styles: `
    th[scope='row'] {
      text-align: start;
    }
    button {
      min-inline-size: 44px;
      min-block-size: 44px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    [aria-pressed='true'] {
      border-color: var(--color-primary);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
  `,
})
export class VariantPickerMatrix {
  readonly options = input.required<VariantPickerOptions>();
  readonly variants = input.required<readonly VariantPickerVariant[]>();
  readonly picked = input.required<Picked>();
  readonly chosen = output<Picked>();

  protected readonly rows = computed(() => this.optionAt(0));
  protected readonly columns = computed(() => this.optionAt(1));

  protected find(
    row: string,
    column: string,
  ): VariantPickerVariant | undefined {
    const [first, second] = [this.rows().name, this.columns().name];
    return this.variants().find(
      ({ options }) =>
        options[first] === row && (!second || options[second] === column),
    );
  }

  protected isPicked({ options }: VariantPickerVariant): boolean {
    return Object.entries(options).every(
      ([name, value]) => this.picked()[name] === value,
    );
  }

  private optionAt(index: number) {
    const name = Object.keys(this.variants()[0].options)[index] ?? '';
    const values = new Set(
      this.variants().map(({ options }) => options[name] ?? ''),
    );
    return { name, values: [...values] };
  }
}

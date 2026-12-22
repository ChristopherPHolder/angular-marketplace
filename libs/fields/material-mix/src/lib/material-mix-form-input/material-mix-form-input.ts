import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Material, readMaterialMix, sumOf } from '../material-mix';

/** Material mix in the sell form. */
@Component({
  selector: 'field-material-mix-form-input',
  imports: [Button, Icon, Input, NumberPipe, TextPipe],
  templateUrl: './material-mix-form-input.html',
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 2);
    }
    .row {
      display: grid;
      grid-template-columns: 1fr 5em auto auto;
      align-items: center;
      gap: calc(var(--space) * 2);
      inline-size: 100%;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    p.wrong {
      color: var(--color-danger);
    }
  `,
})
export class MaterialMixFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Material[] | undefined, unknown>(undefined, {
    transform: readMaterialMix,
  });
  readonly valueChange = output<readonly Material[] | undefined>();

  protected readonly listId = inject(UniqueIds).next('field-material-mix');
  /** Also the ones without a name or a share yet. */
  protected readonly rows = linkedSignal<
    readonly Material[] | undefined,
    readonly Row[]
  >({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readRows(previous.value)) === JSON.stringify(value)
        ? previous.value
        : (value ?? []).map(({ name, share }) => ({
            name,
            share: String(share),
          })),
  });
  protected readonly sum = computed(() => sumOf(this.value() ?? []));

  /** Most mixes have two materials, so the next one gets what is missing. */
  protected add(): void {
    const missing = Math.round((100 - this.sum()) * 10) / 10;
    const share = missing > 0 ? String(missing) : '';
    this.set([...this.rows(), { name: '', share }]);
  }

  protected change(index: number, changes: Partial<Row>): void {
    this.set(
      this.rows().map((row, at) =>
        at === index ? { ...row, ...changes } : row,
      ),
    );
  }

  protected remove(index: number): void {
    this.set(this.rows().filter((_, at) => at !== index));
  }

  private set(rows: readonly Row[]): void {
    this.rows.set(rows);
    this.valueChange.emit(readRows(rows));
  }
}

interface Row {
  readonly name: string;
  readonly share: string;
}

function readRows(rows: readonly Row[]): readonly Material[] | undefined {
  return readMaterialMix(
    rows.map(({ name, share }) => ({
      name,
      share: Number(share.replace(',', '.')),
    })),
  );
}

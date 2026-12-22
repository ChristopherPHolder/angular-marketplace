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
import { Share, readComposition, sumOf } from '../composition';

/** Composition in the sell form. */
@Component({
  selector: 'field-composition-form-input',
  imports: [Button, Icon, Input, NumberPipe, TextPipe],
  templateUrl: './composition-form-input.html',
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
export class CompositionFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Share[] | undefined, unknown>(undefined, {
    transform: readComposition,
  });
  readonly valueChange = output<readonly Share[] | undefined>();

  protected readonly listId = inject(UniqueIds).next('field-composition');
  /** Also the ones without a name or a share yet. */
  protected readonly rows = linkedSignal<
    readonly Share[] | undefined,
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

  /** Most mixes have two parts, so the next one gets what is missing. */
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

function readRows(rows: readonly Row[]): readonly Share[] | undefined {
  return readComposition(
    rows.map(({ name, share }) => ({
      name,
      share: Number(share.replace(',', '.')),
    })),
  );
}

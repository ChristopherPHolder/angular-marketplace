import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { uniqueBy } from '@marketplace/toolkit/collections';
import {
  NUTRIENTS,
  NutritionTable,
  readNutritionTable,
} from '../nutrition-table';

/** In the sell form, in the order of the label it is copied from. */
@Component({
  selector: 'field-nutrition-table-form-input',
  imports: [FormField, Input, Select, TextPipe],
  templateUrl: './nutrition-table-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 12em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class NutritionTableFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NutritionTable | undefined, unknown>(undefined, {
    transform: readNutritionTable,
  });
  readonly valueChange = output<NutritionTable | undefined>();

  protected readonly nutrients = NUTRIENTS;
  protected readonly amounts = computed<SelectOption[]>(() =>
    uniqueBy(
      ['100 g', '100 ml', this.draft().per ?? '100 g'].map((amount) => ({
        value: amount,
        label: amount,
      })),
      ({ value }) => value,
    ),
  );
  /** As it was typed, so that "0," can become "0,5". */
  protected readonly draft = linkedSignal<NutritionTable | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readDraftOf(previous.value)) === JSON.stringify(value)
        ? previous.value
        : draftOf(value),
  });

  protected change(part: keyof NutritionTable, text: string): void {
    this.draft.update((draft) => ({ ...draft, [part]: text }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<Record<keyof NutritionTable, string>>;

function draftOf(value: NutritionTable | undefined): Draft {
  const texts = Object.entries(value ?? {}).map(([name, amount]) => [
    name,
    String(amount),
  ]);
  return { per: '100 g', ...Object.fromEntries(texts) };
}

function readDraftOf({ per, ...amounts }: Draft): NutritionTable | undefined {
  const numbers = Object.entries(amounts)
    .filter(([, text]) => text.trim())
    .map(([name, text]) => [name, Number(text.replace(',', '.'))]);
  return readNutritionTable({ per, ...Object.fromEntries(numbers) });
}

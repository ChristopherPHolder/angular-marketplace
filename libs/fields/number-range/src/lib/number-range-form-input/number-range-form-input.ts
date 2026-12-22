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
import { NumberRange, readNumberRange } from '../number-range';

/** Number range in the sell form. */
@Component({
  selector: 'field-number-range-form-input',
  imports: [FormField, Input, TextPipe],
  templateUrl: './number-range-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class NumberRangeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NumberRange | undefined, unknown>(undefined, {
    transform: readNumberRange,
  });
  readonly valueChange = output<NumberRange | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<NumberRange | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : { from: value?.from?.toString(), to: value?.to?.toString() },
  });

  protected readonly isReversed = computed(() => {
    const { from, to } = this.draft();
    return (numberIn(from) ?? -Infinity) > (numberIn(to) ?? Infinity);
  });

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<Record<'from' | 'to', string>>;

const readDraftOf = (draft: Draft) =>
  readNumberRange({ from: numberIn(draft.from), to: numberIn(draft.to) });

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

function numberIn(text = ''): number | undefined {
  const plain = text.trim().replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(plain) ? Number(plain) : undefined;
}

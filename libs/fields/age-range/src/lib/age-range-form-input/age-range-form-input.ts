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
import { AgeRange, readAgeRange } from '../age-range';

/** Age range in the sell form. */
@Component({
  selector: 'field-age-range-form-input',
  imports: [FormField, Input, TextPipe],
  templateUrl: './age-range-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class AgeRangeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AgeRange | undefined, unknown>(undefined, {
    transform: readAgeRange,
  });
  readonly valueChange = output<AgeRange | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<AgeRange | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : { from: value?.from?.toString(), to: value?.to?.toString() },
  });

  protected readonly isReversed = computed(() => {
    const { from, to } = this.draft();
    return (ageIn(from) ?? 0) > (ageIn(to) ?? Infinity);
  });

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<Record<'from' | 'to', string>>;

const readDraftOf = (draft: Draft) =>
  readAgeRange({ from: ageIn(draft.from), to: ageIn(draft.to) });

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

function ageIn(text = ''): number | undefined {
  return /^\d+$/.test(text.trim()) ? Number(text) : undefined;
}

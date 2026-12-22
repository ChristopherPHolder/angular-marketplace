import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Person, readPerson } from '../person';

/** Person in the sell form. */
@Component({
  selector: 'field-person-form-input',
  imports: [FormField, Input, TextPipe],
  templateUrl: './person-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class PersonFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Person | undefined, unknown>(undefined, {
    transform: readPerson,
  });
  readonly valueChange = output<Person | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<Person | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : { name: value?.name, role: value?.role, photo: value?.photo },
  });

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<Record<'name' | 'role' | 'photo', string>>;

const readDraftOf = (draft: Draft) => readPerson(draft);

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

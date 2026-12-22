import { Component, inject, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { readText } from '../text';

/** Text in the sell form. */
@Component({
  selector: 'field-text-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      [attr.list]="attribute().options ? listId : null"
      maxlength="120"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [value]="typed()"
      (valueChange)="type($event)"
    />
    @if (attribute().options; as options) {
      <datalist [id]="listId">
        @for (option of options; track option) {
          <option [value]="option | text"></option>
        }
      </datalist>
    }
  `,
})
export class TextFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly listId = inject(UniqueIds).next('field-text');
  /** Keeps the space at the end, or nobody could type a second word. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readText(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });

  protected type(text: string): void {
    this.typed.set(text);
    this.valueChange.emit(readText(text));
  }
}

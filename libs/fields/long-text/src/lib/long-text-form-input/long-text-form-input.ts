import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Textarea, TextareaCount } from '@marketplace/design-system/textarea';
import { readLongText } from '../long-text';

/** Long text in the sell form. */
@Component({
  selector: 'field-long-text-form-input',
  imports: [TextPipe, Textarea, TextareaCount],
  template: `
    <textarea
      dsTextarea
      #text="dsTextarea"
      rows="5"
      [maxLength]="2000"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [value]="typed()"
      (valueChange)="type($event)"
    ></textarea>
    <ds-textarea-count [for]="text" />
  `,
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
  `,
})
export class LongTextFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readLongText,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readLongText(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });

  protected type(text: string): void {
    this.typed.set(text);
    this.valueChange.emit(readLongText(text));
  }
}

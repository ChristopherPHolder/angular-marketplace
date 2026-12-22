import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { WebLink, readLink } from '../link';

/** Link in the sell form. */
@Component({
  selector: 'field-link-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      type="url"
      inputmode="url"
      autocomplete="url"
      autocapitalize="none"
      spellcheck="false"
      placeholder="example.com"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [invalid]="isWrong()"
      [value]="typed()"
      (valueChange)="type($event)"
      (blur)="left.set(true)"
    />
    @if (isWrong()) {
      <p role="alert">{{ 'An address looks like www.example.com' | text }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-danger);
    }
  `,
})
export class LinkFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<WebLink | undefined, unknown>(undefined, {
    transform: readLink,
  });
  readonly valueChange = output<WebLink | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<WebLink | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readLink(previous.value)?.url === value?.url
        ? previous.value
        : value === undefined
          ? ''
          : value.url,
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      readLink(this.typed()) === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readLink(text));
  }
}

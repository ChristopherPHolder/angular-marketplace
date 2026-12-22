import {
  Component,
  ElementRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

/**
 * A native text field with our look. Use it with `[(value)]`, or with
 * `[formField]` from signal forms. For an icon or a button inside, wrap it in
 * `ds-input-group`.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real <input> keeps autofill, the right phone keyboard and form submission
  selector: 'input[dsInput]',
  template: '',
  styleUrl: './input.scss',
  host: {
    '[value]': 'value()',
    '[disabled]': 'disabled()',
    '[readOnly]': 'readonly()',
    '[required]': 'required()',
    '[attr.aria-invalid]': 'invalid() || null',
    '(input)': 'value.set(element.value)',
    '(blur)': 'touch.emit()',
  },
})
export class Input implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly touch = output<void>();

  protected readonly element =
    inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    this.element.focus(options);
  }
}

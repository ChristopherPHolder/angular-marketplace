import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  booleanAttribute,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

/** A native text area with our look, that grows with what is typed. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real <textarea> keeps spell checking, resizing and form submission
  selector: 'textarea[dsTextarea]',
  exportAs: 'dsTextarea',
  template: '',
  styleUrl: './textarea.scss',
  host: {
    '[value]': 'value()',
    '[disabled]': 'disabled()',
    '[readOnly]': 'readonly()',
    '[required]': 'required()',
    '[attr.maxlength]': 'maxLength()',
    '[attr.aria-invalid]': 'invalid() || null',
    '[class.auto-grow]': 'autoGrow()',
    '(input)': 'value.set(element.value)',
    '(blur)': 'touch.emit()',
  },
})
export class Textarea implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly maxLength = input<number>();
  /** From the height `rows` gives it, up to 60% of the screen. */
  readonly autoGrow = input(true, { transform: booleanAttribute });
  readonly touch = output<void>();

  protected readonly element =
    inject<ElementRef<HTMLTextAreaElement>>(ElementRef).nativeElement;

  constructor() {
    const css = inject(DOCUMENT).defaultView?.CSS;
    // Newer browsers do it with `field-sizing` alone.
    afterRenderEffect(() => {
      this.value();
      if (!this.autoGrow() || css?.supports('field-sizing', 'content')) return;
      this.element.style.height = 'auto';
      const borders = this.element.offsetHeight - this.element.clientHeight;
      const height = this.element.scrollHeight + borders;
      if (height) this.element.style.height = `${height}px`;
    });
  }

  focus(options?: FocusOptions): void {
    this.element.focus(options);
  }
}

import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

/**
 * A short code from a message or an app. It looks like many boxes but is one
 * field, so pasting, filling in from a message and screen readers just work.
 */
@Component({
  selector: 'ds-code-input',
  templateUrl: './code-input.html',
  styleUrl: './code-input.scss',
})
export class CodeInput implements FormValueControl<string> {
  readonly value = model('');
  readonly length = input(6);
  /** `letters` takes digits as well, and makes everything uppercase. */
  readonly characters = input<'digits' | 'letters'>('digits');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');

  readonly name = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  /** Someone entered the last character. */
  readonly completed = output<string>();

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly caret = signal<number | null>(null);
  protected readonly boxes = computed(() =>
    Array.from({ length: this.length() }, (_, index) => ({
      character: this.value()[index] ?? '',
      active: index === this.caret(),
    })),
  );

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected type(): void {
    const field = this.field().nativeElement;
    const before = this.value();
    const code = this.clean(field.value);
    // The value may not change, and then the binding leaves the field alone.
    if (field.value !== code) field.value = code;
    this.value.set(code);
    this.followCaret();
    if (code.length === this.length() && code !== before) {
      this.completed.emit(code);
    }
  }

  protected followCaret(): void {
    const { selectionStart } = this.field().nativeElement;
    this.caret.set(Math.min(selectionStart ?? 0, this.length() - 1));
  }

  protected leave(): void {
    this.caret.set(null);
    this.touch.emit();
  }

  private clean(text: string): string {
    const wanted =
      this.characters() === 'digits'
        ? text.replace(/\D/g, '')
        : text.replace(/[^\p{L}\d]/gu, '').toUpperCase();
    return wanted.slice(0, this.length());
  }
}

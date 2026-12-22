import {
  Component,
  ElementRef,
  afterEveryRender,
  booleanAttribute,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

/**
 * A native select with our look, so a phone shows its own picker.
 * Give it `options`, or put `<option>` and `<optgroup>` elements inside.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real <select> keeps the phone's picker, autofill and labels
  selector: 'select[dsSelect]',
  template: `
    @if (placeholder(); as text) {
      <option value="" [disabled]="required()">{{ text }}</option>
    }
    @for (option of options(); track option.value) {
      <option
        [value]="option.value"
        [disabled]="option.disabled ?? false"
        [attr.selected]="option.value === value() ? '' : null"
      >
        {{ option.label }}
      </option>
    }
    <ng-content />
  `,
  styleUrl: './select.scss',
  host: {
    '[class.large]': 'size() === "large"',
    '[class.empty]': 'value() === ""',
    '[disabled]': 'disabled()',
    '[required]': 'required()',
    '[attr.aria-invalid]': 'invalid() && touched() ? true : null',
    '(change)': 'pick()',
    '(blur)': 'touch.emit()',
  },
})
export class Select implements FormValueControl<string> {
  readonly value = model('');
  readonly options = input<readonly SelectOption[]>([]);
  /** Shown while nothing is picked. Unless `required`, it also takes the choice back. */
  readonly placeholder = input<string>();
  readonly size = input<'medium' | 'large'>('medium');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly element =
    inject<ElementRef<HTMLSelectElement>>(ElementRef).nativeElement;

  constructor() {
    // A select forgets a value it has no option for, and options may arrive later.
    afterEveryRender({
      write: () => {
        if (this.element.value !== this.value()) {
          this.element.value = this.value();
        }
      },
    });
  }

  focus(options?: FocusOptions): void {
    this.element.focus(options);
  }

  protected pick(): void {
    this.value.set(this.element.value);
  }
}

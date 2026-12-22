import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import {
  transformedValue,
  type FormValueControl,
} from '@angular/forms/signals';

/**
 * A number to type, or to change step by step with buttons and arrow keys.
 * It is a text field inside: `type="number"` loses what it can't read, such as "1,".
 */
@Component({
  selector: 'ds-number-input',
  templateUrl: './number-input.html',
  styleUrl: './number-input.scss',
})
export class NumberInput implements FormValueControl<number | null> {
  /** `null` while the field is empty. */
  readonly value = model<number | null>(null);
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** Names the field for screen readers, unless a `<label>` does. */
  readonly label = input<string>();
  readonly decreaseLabel = input.required<string>();
  readonly increaseLabel = input.required<string>();
  /** How decimals are shown. Both are understood. */
  readonly decimalSeparator = input<'.' | ','>('.');
  /** The id for the input inside, for a `<label for>`. */
  readonly inputId = input<string>();
  readonly describedBy = input<string>();
  readonly touch = output<void>();

  protected readonly text = transformedValue(this.value, {
    parse: (text: string) => {
      const compact = text.replace(/\s/g, '').replace(',', '.');
      if (!compact) return { value: null };
      const number = Number(compact);
      return Number.isFinite(number)
        ? { value: number }
        : { error: { kind: 'number' } };
    },
    format: (value) => this.format(value),
  });
  protected readonly isWrong = computed(
    () =>
      this.text.parseErrors().length > 0 || (this.invalid() && this.touched()),
  );
  protected readonly isFixed = computed(
    () => this.disabled() || this.readonly(),
  );
  protected readonly canDecrease = computed(
    () => !this.isFixed() && this.current() > (this.min() ?? -Infinity),
  );
  protected readonly canIncrease = computed(
    () => !this.isFixed() && this.current() < (this.max() ?? Infinity),
  );

  private readonly current = computed(() => this.value() ?? 0);
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected change(steps: number, event?: Event): void {
    event?.preventDefault();
    if (this.isFixed()) return;
    const isEmpty = this.value() === null;
    this.show(isEmpty ? 0 : this.current() + steps * this.step());
  }

  protected leave(): void {
    if (this.value() !== null && !this.text.parseErrors().length) {
      this.show(this.current());
    }
    this.touch.emit();
  }

  /** Writes a number neatly and within the limits. */
  private show(number: number): void {
    const limited = Math.max(
      this.min() ?? -Infinity,
      Math.min(this.max() ?? Infinity, number),
    );
    // 0.1 + 0.2 is 0.30000000000000004 otherwise.
    this.text.set(this.format(Number(limited.toFixed(10))));
  }

  private format(value: number | null): string {
    return value === null
      ? ''
      : String(value).replace('.', this.decimalSeparator());
  }
}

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
import type { FormValueControl } from '@angular/forms/signals';

/** Picks a number by feel. Two ends of a range are `ds-range-slider`. */
@Component({
  selector: 'ds-slider',
  template: `
    <!-- The value comes last: the browser fits it into the limits it knows. -->
    <input
      #field
      type="range"
      [attr.id]="inputId()"
      [name]="name()"
      [min]="min() ?? 0"
      [max]="max() ?? 100"
      [step]="step()"
      [value]="value()"
      [disabled]="disabled()"
      [attr.aria-label]="label()"
      [attr.aria-describedby]="describedBy()"
      [attr.aria-invalid]="invalid() && touched() ? true : null"
      [attr.aria-valuetext]="text()"
      [style.--filled]="filled()"
      (input)="value.set(field.valueAsNumber)"
      (change)="committed.emit(field.valueAsNumber)"
      (blur)="touch.emit()"
    />
    @if (showValue()) {
      <output aria-hidden="true">{{ text() }}</output>
    }
  `,
  styleUrl: './slider.scss',
})
export class Slider implements FormValueControl<number> {
  readonly value = model(0);
  readonly min = input<number | undefined>(0);
  readonly max = input<number | undefined>(100);
  readonly step = input(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** Names the slider for screen readers, unless a `<label>` does. */
  readonly label = input<string>();
  /** Writes the value the way people say it: `(value) => value + ' km'`. */
  readonly format = input<(value: number) => string>(String);
  readonly showValue = input(false, { transform: booleanAttribute });
  /** The id for the input inside, for a `<label for>`. */
  readonly inputId = input<string>();
  readonly describedBy = input<string>();

  /** Somebody let go: the moment to do slow things, such as loading results. */
  readonly committed = output<number>();
  readonly touch = output<void>();

  protected readonly text = computed(() => this.format()(this.value()));
  /** From 0 to 1, how much of the track is behind the thumb. */
  protected readonly filled = computed(() => {
    const min = this.min() ?? 0;
    const length = (this.max() ?? 100) - min;
    if (length <= 0) return 0;
    return Math.min(1, Math.max(0, (this.value() - min) / length));
  });
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }
}

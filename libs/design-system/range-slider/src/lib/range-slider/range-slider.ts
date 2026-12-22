import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

export interface NumberRange {
  readonly from: number;
  readonly to: number;
}

/** Picks where a range starts and ends, such as a price from 20 to 80. */
@Component({
  selector: 'ds-range-slider',
  templateUrl: './range-slider.html',
  styleUrl: './range-slider.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '(focusout)': 'leave($event)',
  },
})
export class RangeSlider implements FormValueControl<NumberRange> {
  readonly value = model.required<NumberRange>();
  /** Where the track starts and ends. Forms keep `min` and `max` for themselves. */
  readonly lowest = input(0);
  readonly highest = input(100);
  readonly step = input(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });

  /** Names both ends together, unless something else does. */
  readonly label = input<string>();
  readonly fromLabel = input.required<string>();
  readonly toLabel = input.required<string>();
  /** Writes a number the way people say it: `(value) => '€' + value`. */
  readonly format = input<(value: number) => string>(String);
  readonly showValues = input(false, { transform: booleanAttribute });

  /** Somebody let go: the moment to do slow things, such as loading results. */
  readonly committed = output<NumberRange>();
  readonly touch = output<void>();

  protected readonly start = computed(() => this.share(this.value().from));
  protected readonly end = computed(() => this.share(this.value().to));
  protected readonly fromText = computed(() =>
    this.format()(this.value().from),
  );
  protected readonly toText = computed(() => this.format()(this.value().to));

  private readonly from =
    viewChild.required<ElementRef<HTMLInputElement>>('startField');
  private readonly to =
    viewChild.required<ElementRef<HTMLInputElement>>('endField');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    this.from().nativeElement.focus(options);
  }

  /** One end stops at the other instead of passing it. */
  protected slideFrom(number: number): void {
    const { to } = this.value();
    const next = Math.min(number, to);
    this.value.set({ from: next, to });
    this.from().nativeElement.valueAsNumber = next;
  }

  protected slideTo(number: number): void {
    const { from } = this.value();
    const next = Math.max(number, from);
    this.value.set({ from, to: next });
    this.to().nativeElement.valueAsNumber = next;
  }

  /** A click on the track brings the closer end there. */
  protected jump(event: MouseEvent): void {
    if (this.disabled() || event.target instanceof HTMLInputElement) return;
    const track = event.currentTarget as HTMLElement;
    const { left, width } = track.getBoundingClientRect();
    if (!width) return;
    const fromLeft = (event.clientX - left) / width;
    const share = track.matches(':dir(rtl)') ? 1 - fromLeft : fromLeft;
    const number = this.lowest() + share * (this.highest() - this.lowest());
    const isCloserToStart =
      Math.abs(number - this.value().from) < Math.abs(number - this.value().to);
    const field = (isCloserToStart ? this.from() : this.to()).nativeElement;
    // The field rounds to a step by itself.
    field.valueAsNumber = number;
    if (isCloserToStart) this.slideFrom(field.valueAsNumber);
    else this.slideTo(field.valueAsNumber);
    field.focus();
    this.committed.emit(this.value());
  }

  protected leave(event: FocusEvent): void {
    if (!this.element.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }

  private share(number: number): number {
    const length = this.highest() - this.lowest();
    if (length <= 0) return 0;
    return Math.min(1, Math.max(0, (number - this.lowest()) / length));
  }
}

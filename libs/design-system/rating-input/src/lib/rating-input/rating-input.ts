import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import type { FormValueControl } from '@angular/forms/signals';
import { RatingStar } from '@marketplace/design-system/rating';

/** Lets people rate with stars. They are radio buttons underneath. */
@Component({
  selector: 'ds-rating-input',
  imports: [RatingStar],
  templateUrl: './rating-input.html',
  styleUrl: './rating-input.scss',
  host: {
    role: 'radiogroup',
    '[class.large]': 'size() === "large"',
    '[class.invalid]': 'looksInvalid()',
    '[class.disabled]': 'disabled()',
    '[attr.aria-label]': 'label()',
    '[attr.aria-required]': 'required() ? true : null',
    '[attr.aria-disabled]': 'disabled() ? true : null',
    '[attr.aria-invalid]': 'looksInvalid() ? true : null',
    '(focusout)': 'leave($event)',
  },
})
export class RatingInput implements FormValueControl<number> {
  /** The number of stars, or 0 before anybody rated. */
  readonly value = model(0);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** Names the group for screen readers, unless something else does. */
  readonly label = input<string>();
  /** What each star means, from bad to good. There are as many stars as texts. */
  readonly optionLabels = input.required<readonly string[]>();
  readonly size = input<'medium' | 'large'>('medium');
  readonly touch = output<void>();

  protected readonly pointedAt = signal(0);
  protected readonly shown = computed(() => this.pointedAt() || this.value());
  protected readonly meaning = computed(
    () => this.optionLabels()[this.shown() - 1] ?? '',
  );
  protected readonly looksInvalid = computed(
    () => this.invalid() && this.touched(),
  );
  protected readonly groupName = computed(() => this.name() || this.id);

  private readonly id = inject(UniqueIds).next('ds-rating-input');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    const target =
      this.element.querySelector<HTMLElement>('input:checked') ??
      this.element.querySelector<HTMLElement>('input');
    target?.focus(options);
  }

  protected pointAt(stars: number, event: PointerEvent): void {
    // A finger doesn't hover: it would leave the preview behind.
    if (event.pointerType === 'mouse' && !this.disabled()) {
      this.pointedAt.set(stars);
    }
  }

  protected leave(event: FocusEvent): void {
    if (!this.element.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }
}

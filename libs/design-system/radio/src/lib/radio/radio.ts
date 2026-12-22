import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import type { FormValueControl } from '@angular/forms/signals';

/** One choice out of a few, all in sight. Put `ds-radio-option` elements inside. */
@Component({
  selector: 'ds-radio',
  template: `<ng-content />`,
  styleUrl: './radio.scss',
  host: {
    role: 'radiogroup',
    '[class]': 'orientation()',
    '[attr.aria-label]': 'label()',
    '[attr.aria-required]': 'required() ? true : null',
    '[attr.aria-disabled]': 'disabled() ? true : null',
    '[attr.aria-invalid]': 'looksInvalid() ? true : null',
    '(focusout)': 'leave($event)',
  },
})
export class Radio implements FormValueControl<string> {
  /** The value of the picked option, or an empty text. */
  readonly value = model('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** Names the group for screen readers, unless something else does. */
  readonly label = input<string>();
  /** Side by side wraps onto the next line when there is no room. */
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  /** A card gives each option a frame, for choices worth a closer look. */
  readonly appearance = input<'plain' | 'card'>('plain');
  readonly touch = output<void>();

  /** @internal The browser moves between radios that share a name. */
  readonly groupName = computed(() => this.name() || this.id);
  /** @internal */
  readonly looksInvalid = computed(() => this.invalid() && this.touched());

  private readonly id = inject(UniqueIds).next('ds-radio');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    const target =
      this.element.querySelector<HTMLElement>('input:checked') ??
      this.element.querySelector<HTMLElement>('input:enabled');
    target?.focus(options);
  }

  protected leave(event: FocusEvent): void {
    if (!this.element.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }
}

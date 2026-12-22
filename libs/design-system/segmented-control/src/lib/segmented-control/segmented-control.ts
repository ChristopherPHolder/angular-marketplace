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

/**
 * Switches between two to five short options, such as list and map.
 * Put `ds-segmented-option` elements inside. They are radio buttons underneath.
 */
@Component({
  selector: 'ds-segmented-control',
  template: `<ng-content />`,
  styleUrl: './segmented-control.scss',
  host: {
    role: 'radiogroup',
    '[class.stretched]': 'stretched()',
    '[class.small]': 'size() === "small"',
    '[class.disabled]': 'disabled()',
    '[attr.aria-label]': 'label()',
    '[attr.aria-disabled]': 'disabled() ? true : null',
    '(focusout)': 'leave($event)',
  },
})
export class SegmentedControl implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly name = input('');

  /** Names the group for screen readers, unless something else does. */
  readonly label = input<string>();
  readonly size = input<'small' | 'medium'>('medium');
  /** Fills the width it gets, with equal parts. */
  readonly stretched = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  /** @internal The browser moves between radios that share a name. */
  readonly groupName = computed(() => this.name() || this.id);

  private readonly id = inject(UniqueIds).next('ds-segmented-control');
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

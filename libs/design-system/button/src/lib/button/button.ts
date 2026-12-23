import {
  booleanAttribute,
  Component,
  ElementRef,
  inject,
  input,
  Renderer2,
} from '@angular/core';
import { Spinner } from '@marketplace/design-system/spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';

/** The look of every button, and of links that should look like one. */
@Component({
  // It has to be the native element, for the keyboard, forms and routerLink.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[dsButton], a[dsButton]',
  imports: [Spinner],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class.wide]': 'wide()',
    '[class.icon-only]': 'iconOnly()',
    '[attr.aria-busy]': 'loading() || null',
    '[attr.aria-disabled]': 'loading() || null',
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('medium');
  /** Shows a spinner and ignores clicks. Focus and width stay as they were. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Takes the full width there is. */
  readonly wide = input(false, { transform: booleanAttribute });
  /** Square, for a single icon. Give the element an `aria-label`. */
  readonly iconOnly = input(false, { transform: booleanAttribute });

  constructor() {
    // Before the listeners of whoever uses the button, so they don't hear it.
    inject(Renderer2).listen(
      inject<ElementRef<HTMLElement>>(ElementRef).nativeElement,
      'click',
      (event: Event) => {
        if (!this.loading()) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      },
      { capture: true },
    );
  }
}

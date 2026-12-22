import { Component, ElementRef, Renderer2, inject, input } from '@angular/core';
import { Icon, IconName } from '@marketplace/design-system/icon';

/** One thing to do, or a place to go. A shortcut or a number goes in the slot `end`. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real button or link, so routerLink and opening in a new tab work
  selector: 'button[dsMenuItem], a[dsMenuItem]',
  imports: [Icon],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.scss',
  host: {
    type: 'button',
    tabindex: '-1',
    '[attr.role]': 'checked() === undefined ? "menuitem" : "menuitemcheckbox"',
    '[attr.aria-checked]': 'checked()',
    '[attr.aria-disabled]': 'disabled() || null',
    '[class.danger]': 'danger()',
  },
})
export class MenuItem {
  readonly icon = input<IconName>();
  /** For what can't be undone. */
  readonly danger = input(false);
  /** Set it to make the item a choice to switch on and off. */
  readonly checked = input<boolean>();
  /** Can still be reached with the keyboard, so people learn that it exists. */
  readonly disabled = input(false);

  constructor() {
    const { nativeElement } = inject<ElementRef<HTMLElement>>(ElementRef);
    // While capturing, to be ahead of whoever listens to the click.
    inject(Renderer2).listen(
      nativeElement,
      'click',
      (event: Event) => this.stop(event),
      { capture: true },
    );
  }

  private stop(event: Event): void {
    if (!this.disabled()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}

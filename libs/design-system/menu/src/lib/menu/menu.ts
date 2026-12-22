import {
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

/** How long someone can wait between two letters of a name, in milliseconds. */
const TYPING_PAUSE = 600;

/**
 * Things to do with something. Put `dsMenuItem` buttons and links inside.
 * Arrow keys, Home, End and the first letters of a name move through them.
 */
@Component({
  selector: 'ds-menu',
  template: `<ng-content />`,
  styleUrl: './menu.scss',
  host: {
    role: 'menu',
    '[attr.aria-label]': 'label()',
    '[attr.tabindex]': 'inside() ? -1 : 0',
    '(focus)': 'focusFirst()',
    '(focusin)': 'inside.set($event.target !== element)',
    '(focusout)': 'inside.set(false)',
    '(keydown)': 'press($event)',
    '(click)': 'choose($event)',
  },
})
export class Menu {
  readonly label = input.required<string>();

  /** Something was picked, so a menu that came up can go away. */
  readonly chosen = output<void>();
  /** Escape or Tab was pressed. */
  readonly dismissed = output<void>();

  protected readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly inside = signal(false);
  private typed = '';
  private typedAt = 0;

  focusFirst(): void {
    this.items().at(0)?.focus();
  }

  focusLast(): void {
    this.items().at(-1)?.focus();
  }

  protected press(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Tab') return this.dismissed.emit();
    if (event.key === 'Escape') {
      this.dismissed.emit();
    } else if (event.key === 'ArrowDown') {
      this.move(1);
    } else if (event.key === 'ArrowUp') {
      this.move(-1);
    } else if (event.key === 'Home') {
      this.focusFirst();
    } else if (event.key === 'End') {
      this.focusLast();
    } else if (event.key === ' ' && !this.isTyping(event)) {
      // Links only listen to Enter.
      (event.target as HTMLElement).click();
    } else if (event.key.length === 1) {
      this.jumpTo(event);
    } else {
      return;
    }
    event.preventDefault();
  }

  protected choose(event: Event): void {
    const item = (event.target as Element).closest('[role^=menuitem]');
    if (item && !item.matches('[aria-disabled=true]')) this.chosen.emit();
  }

  private move(by: 1 | -1): void {
    const items = this.items();
    const from = items.indexOf(this.focused());
    items.at((from + by) % items.length)?.focus();
  }

  private isTyping(event: KeyboardEvent): boolean {
    return this.typed !== '' && event.timeStamp - this.typedAt < TYPING_PAUSE;
  }

  private jumpTo(event: KeyboardEvent): void {
    const letter = event.key.toLowerCase();
    this.typed = this.isTyping(event) ? this.typed + letter : letter;
    this.typedAt = event.timeStamp;

    const items = this.items();
    const from = items.indexOf(this.focused());
    // The first letter goes on to the next match, more letters narrow it down.
    const start = this.typed.length === 1 ? from + 1 : Math.max(0, from);
    [...items.slice(start), ...items.slice(0, start)]
      .find((item) =>
        item.textContent.trim().toLowerCase().startsWith(this.typed),
      )
      ?.focus();
  }

  private focused(): HTMLElement {
    return this.element.ownerDocument.activeElement as HTMLElement;
  }

  /** Looked up in the page, because items can come in through another component. */
  private items(): HTMLElement[] {
    return [...this.element.querySelectorAll<HTMLElement>('[role^=menuitem]')];
  }
}

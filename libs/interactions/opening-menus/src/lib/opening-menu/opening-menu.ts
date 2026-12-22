import {
  DestroyRef,
  Directive,
  ElementRef,
  Renderer2,
  computed,
  effect,
  inject,
  input,
  model,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { OpeningMenusChoice, openingMenus } from '../opening-menus';

/** In milliseconds. */
const TIMING = {
  /** So a menu doesn't open for a mouse on its way to something else. */
  open: 120,
  /** So it stays while the mouse crosses the gap between button and menu. */
  close: 300,
  hold: 500,
} as const;

/**
 * For the button that opens a menu. It says when, through `open`:
 *
 * ```html
 * <button interactionOpeningMenu [menu]="menu" [(open)]="isOpen">More</button>
 * <ds-menu #menu [hidden]="!isOpen()">…</ds-menu>
 * ```
 *
 * Whatever the market chose, a tap opens it, and so do the arrow down and the
 * menu key. Only with `press-and-hold` a tap still does what the button is for.
 */
@Directive({
  selector: 'button[interactionOpeningMenu]',
  exportAs: 'interactionOpeningMenu',
  host: {
    'aria-haspopup': 'menu',
    '[attr.aria-expanded]': 'open()',
    '(click)': 'click($event)',
    '(pointerenter)': 'enter($event)',
    '(pointerleave)': 'leave($event)',
    '(pointerdown)': 'press($event)',
    '(pointerup)': 'stopTimer()',
    '(pointercancel)': 'stopTimer()',
    '(contextmenu)': 'showInstead($event)',
    '(keydown.arrowdown)': 'showInstead($event)',
    '(keydown.escape)': 'close()',
  },
})
export class OpeningMenu {
  private readonly interactions = inject(Interactions);
  private readonly button = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this menu only. */
  readonly interactionOpeningMenu = input<OpeningMenusChoice | ''>('');
  /** The menu itself, so it stays open while the mouse is in there. */
  readonly menu = input<HTMLElement>();
  readonly open = model(false);

  readonly choice = computed(
    () =>
      this.interactionOpeningMenu() || this.interactions.choice(openingMenus),
  );
  private timer?: ReturnType<typeof setTimeout>;
  private wasHeld = false;
  private usesMouse = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTimer());

    // Letting go after holding isn't a click on the button, so nobody else may
    // hear of it. One with the keyboard has no detail, and was meant.
    inject(Renderer2).listen(
      this.button.nativeElement,
      'click',
      (event: MouseEvent) => {
        if (!this.wasHeld || !event.detail) return;
        event.preventDefault();
        event.stopPropagation();
      },
      { capture: true },
    );

    effect((onCleanup) => {
      const menu = this.menu();
      if (!menu) return;
      const listening = new AbortController();
      const { signal } = listening;
      menu.addEventListener('pointerenter', () => this.stopTimer(), { signal });
      menu.addEventListener('pointerleave', (event) => this.leave(event), {
        signal,
      });
      menu.addEventListener(
        'keydown',
        ({ key }) => {
          if (key !== 'Escape') return;
          this.close();
          this.button.nativeElement.focus();
        },
        { signal },
      );
      onCleanup(() => listening.abort());
    });
  }

  protected click(event: MouseEvent): void {
    if (this.choice() === 'press-and-hold') return;
    this.stopTimer();
    // A mouse has opened it by hovering already, and its click means "yes, this".
    const hoveredOpen =
      this.choice() === 'hover' && event.detail > 0 && this.usesMouse;
    this.open.update((open) => hoveredOpen || !open);
  }

  protected enter({ pointerType }: PointerEvent): void {
    if (this.choice() === 'hover' && pointerType !== 'touch') {
      this.wait(TIMING.open, () => this.open.set(true));
    }
  }

  protected leave({ pointerType }: PointerEvent): void {
    this.stopTimer();
    if (this.choice() === 'hover' && pointerType !== 'touch') {
      this.wait(TIMING.close, () => this.close());
    }
  }

  protected press({ button, pointerType }: PointerEvent): void {
    this.usesMouse = pointerType === 'mouse';
    this.wasHeld = false;
    if (this.choice() !== 'press-and-hold' || button !== 0) return;
    this.wait(TIMING.hold, () => {
      this.wasHeld = true;
      this.open.set(true);
    });
  }

  /** Also for the right mouse button, which expects a menu where one can be held open. */
  protected showInstead(event: Event): void {
    const isRightClick = event.type === 'contextmenu';
    if (isRightClick && this.choice() !== 'press-and-hold') return;
    // Phones send this for a long press too, sometimes before we count to the end.
    this.wasHeld = isRightClick;
    event.preventDefault();
    this.stopTimer();
    this.open.set(true);
  }

  protected close(): void {
    this.stopTimer();
    this.open.set(false);
  }

  protected stopTimer(): void {
    clearTimeout(this.timer);
  }

  private wait(milliseconds: number, then: () => void): void {
    this.stopTimer();
    this.timer = setTimeout(then, milliseconds);
  }
}

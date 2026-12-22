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
import { MENU_TIMING, OpeningMenusChoice, openingMenus } from './opening-menus';

/**
 * For the button that opens a menu. It only says when, through `open`; showing
 * the menu and moving the focus into it is up to the menu. Whatever the market
 * chose, a keyboard opens it with the arrow down or the menu key.
 *
 * With `press-and-hold` a normal click still does what the button is for.
 */
@Directive({
  selector: 'button[interactionOpeningMenu]',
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
export class OpeningMenuDirective {
  private readonly interactions = inject(Interactions);
  private readonly button = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this menu only. */
  readonly given = input<OpeningMenusChoice | ''>('', {
    alias: 'interactionOpeningMenu',
  });
  /** The menu itself, so it stays open while the mouse is in there. */
  readonly menu = input<HTMLElement>();
  readonly open = model(false);

  private readonly choice = computed(
    () => this.given() || this.interactions.choice(openingMenus),
  );
  private timer?: ReturnType<typeof setTimeout>;
  private wasHeld = false;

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
    const hoveredOpen = this.choice() === 'hover' && event.detail > 0;
    this.open.update((open) => hoveredOpen || !open);
  }

  protected enter({ pointerType }: PointerEvent): void {
    if (this.choice() === 'hover' && pointerType !== 'touch') {
      this.wait(MENU_TIMING.open, () => this.open.set(true));
    }
  }

  protected leave({ pointerType }: PointerEvent): void {
    this.stopTimer();
    if (this.choice() === 'hover' && pointerType !== 'touch') {
      this.wait(MENU_TIMING.close, () => this.close());
    }
  }

  protected press({ button }: PointerEvent): void {
    this.wasHeld = false;
    if (this.choice() !== 'press-and-hold' || button !== 0) return;
    this.wait(MENU_TIMING.hold, () => {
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

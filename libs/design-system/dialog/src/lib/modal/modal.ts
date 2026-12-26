import {
  DestroyRef,
  Directive,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  output,
} from '@angular/core';

/**
 * Opens a native `<dialog>` above everything else and keeps it in step with a
 * signal. `ds-dialog`, `ds-drawer` and `ds-lightbox` are built on it.
 *
 * It never closes by itself. It says that someone wants to, with `dismissed`.
 */
@Directive({
  selector: 'dialog[dsModal]',
  host: {
    '(cancel)': 'cancel($event)',
    '(close)': 'closedByItself()',
    '(keydown.escape)': 'dismiss($event)',
    '(pointerdown)': 'pressStart = $event.target',
    '(click)': 'pressBackdrop($event)',
  },
})
export class Modal {
  readonly open = input.required<boolean>({ alias: 'dsModal' });
  /** Whether Escape and a press next to it count. */
  readonly dismissible = input(true);
  readonly dismissed = output<void>();

  protected pressStart: EventTarget | null = null;
  private readonly element =
    inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  private cameFrom: Element | null = null;

  constructor() {
    afterRenderEffect(() => {
      if (this.open()) this.show();
      else this.hide();
    });
    inject(DestroyRef).onDestroy(() => this.hide());
  }

  protected dismiss(event: Event): void {
    // Something inside, such as an open menu, used the key already.
    if (event.defaultPrevented) return;
    event.preventDefault();
    if (this.dismissible()) this.dismissed.emit();
  }

  /** The back button of a phone. File inputs inside send this event too. */
  protected cancel(event: Event): void {
    if (event.target === this.element) this.dismiss(event);
  }

  /** A `<form method="dialog">` inside closes it without asking. */
  protected closedByItself(): void {
    if (this.open() && !this.element.open) this.dismissed.emit();
  }

  /** Selecting text and letting go outside isn't a press on the backdrop. */
  protected pressBackdrop(event: Event): void {
    const outside =
      event.target === this.element && this.pressStart === this.element;
    if (outside) this.dismiss(event);
  }

  private show(): void {
    if (this.element.open) return;
    this.cameFrom = this.element.ownerDocument.activeElement;
    if (typeof this.element.showModal === 'function') {
      this.element.showModal();
      this.openFrom(this.cameFrom);
    } else {
      this.element.setAttribute('open', '');
      this.element.setAttribute('aria-modal', 'true');
      this.element.tabIndex = -1;
      this.element.focus();
    }
  }

  /**
   * Tells the styles where on the dialog the button would be, so it can grow out
   * of it: `transform-origin: var(--opens-from)`.
   */
  private openFrom(opener: Element | null): void {
    const { body } = this.element.ownerDocument;
    if (!opener || opener === body) {
      this.element.style.removeProperty('--opens-from');
      return;
    }
    const { left, top, width, height } = opener.getBoundingClientRect();
    // Where it will be. What the browser measures now is on its way there.
    const x = left + width / 2 - this.element.offsetLeft;
    const y = top + height / 2 - this.element.offsetTop;
    this.element.style.setProperty('--opens-from', `${x}px ${y}px`);
  }

  private hide(): void {
    if (!this.element.open) return;
    if (typeof this.element.close === 'function') this.element.close();
    else this.element.removeAttribute('open');

    const focused = this.element.ownerDocument.activeElement;
    const lost =
      !focused ||
      focused === this.element.ownerDocument.body ||
      this.element.contains(focused);
    if (lost && this.cameFrom && 'focus' in this.cameFrom) {
      (this.cameFrom as HTMLElement).focus();
    }
  }
}

import {
  Directive,
  ElementRef,
  DOCUMENT,
  afterRenderEffect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

const FOCUSABLE =
  'a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex="0"]';

/**
 * Opens a <dialog> on top of the page. The browser then keeps the focus inside,
 * closes on Escape and gives the focus back. Where it can't, as in tests, we do that.
 */
@Directive({
  selector: 'dialog[layoutModal]',
  exportAs: 'layoutModal',
  host: {
    'aria-modal': 'true',
    '(close)': 'returnFocus()',
    '(click)': 'closeFromBackdrop($event)',
    '(keydown)': 'press($event)',
  },
})
export class Modal {
  /** Opens by itself after this many seconds. */
  readonly openAfter = input<number>();

  /** Stays true, so what is inside loads once and remembers what people did. */
  readonly wasOpened = signal(false);

  private readonly dialog: HTMLDialogElement = inject(ElementRef).nativeElement;
  private readonly isSupported = typeof this.dialog.showModal === 'function';
  private opener?: HTMLElement;

  constructor() {
    const document = inject(DOCUMENT);
    afterRenderEffect((onCleanup) => {
      const seconds = this.openAfter();
      if (seconds === undefined) return;
      const timer = setTimeout(() => {
        // Never on top of another one, and not again after someone opened it.
        const isBusy = document.querySelector('dialog[open]');
        if (!isBusy && !untracked(this.wasOpened)) this.open();
      }, seconds * 1000);
      onCleanup(() => clearTimeout(timer));
    });
  }

  open(opener?: HTMLElement): void {
    this.opener = opener;
    this.wasOpened.set(true);
    if (this.isSupported) {
      this.dialog.showModal();
    } else {
      this.dialog.setAttribute('open', '');
      this.focusable().at(0)?.focus();
    }
  }

  close(): void {
    if (this.isSupported) {
      this.dialog.close();
    } else {
      this.dialog.removeAttribute('open');
      this.returnFocus();
    }
  }

  protected returnFocus(): void {
    this.opener?.focus();
  }

  /** The dialog has no padding, so a click on itself was beside its content. */
  protected closeFromBackdrop(event: Event): void {
    if (event.target === this.dialog) this.close();
  }

  protected press(event: KeyboardEvent): void {
    if (this.isSupported) return;
    if (event.key === 'Escape') this.close();
    if (event.key !== 'Tab') return;
    const focusable = this.focusable();
    const [from, to] = event.shiftKey
      ? [focusable.at(0), focusable.at(-1)]
      : [focusable.at(-1), focusable.at(0)];
    if (event.target !== from) return;
    event.preventDefault();
    to?.focus();
  }

  private focusable(): readonly HTMLElement[] {
    return [...this.dialog.querySelectorAll<HTMLElement>(FOCUSABLE)];
  }
}

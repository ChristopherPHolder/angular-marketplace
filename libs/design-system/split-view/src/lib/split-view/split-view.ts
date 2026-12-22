import {
  Component,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';

/**
 * A list with the picked item beside it, such as messages. Without the room for both
 * it shows one at a time, with a way back.
 */
@Component({
  selector: 'ds-split-view',
  templateUrl: './split-view.html',
  styleUrl: './split-view.scss',
  host: {
    '[class.open]': 'detailOpen()',
    '[style.--list-width]': 'listWidth()',
  },
})
export class SplitView {
  /** Whether an item is open. Set it when somebody picks one. */
  readonly detailOpen = model(false);
  /** Names for both sides, for screen readers. */
  readonly listLabel = input.required<string>();
  readonly detailLabel = input.required<string>();
  /** Goes from the item back to the list, where only one fits: "All messages". */
  readonly backLabel = input.required<string>();
  /** How wide the list is beside an item: any CSS length. */
  readonly listWidth = input<string>();

  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  private readonly detail =
    viewChild.required<ElementRef<HTMLElement>>('detail');
  private readonly document =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.ownerDocument;
  /** What opened the item, to come back to. */
  private opener: HTMLElement | null = null;

  constructor() {
    let wasOpen: boolean | undefined;
    afterRenderEffect({
      mixedReadWrite: () => {
        const isOpen = this.detailOpen();
        const hasChanged = wasOpen !== undefined && wasOpen !== isOpen;
        wasOpen = isOpen;
        if (hasChanged) this.moveFocus(isOpen);
      },
    });
  }

  /** The browser drops the focus together with the side it hides. */
  private moveFocus(isOpen: boolean): void {
    const detail = this.detail().nativeElement;
    if (isOpen) {
      if (isHidden(this.list().nativeElement)) {
        detail.focus({ preventScroll: true });
      }
      return;
    }
    const focused = this.document.activeElement;
    if (detail.contains(focused) || focused === this.document.body) {
      this.opener?.focus();
    }
  }

  protected rememberOpener(event: FocusEvent): void {
    this.opener = event.target as HTMLElement;
  }
}

function isHidden(element: HTMLElement): boolean {
  const { defaultView } = element.ownerDocument;
  return defaultView?.getComputedStyle(element).display === 'none';
}

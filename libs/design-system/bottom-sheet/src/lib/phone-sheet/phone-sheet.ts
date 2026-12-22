import {
  afterNextRender,
  booleanAttribute,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  input,
} from '@angular/core';

/** Has to be what the style sheet says. */
const LARGE_SCREEN = '(width >= 48rem)';

/**
 * Part of the page on a large screen, a sheet over it on a phone. The same
 * element either way, so nothing in it is lost when the window changes.
 *
 * Give it an `id`, and open it with `<button [attr.popovertarget]="id">`, which
 * also works before the page has any JavaScript. Hide that button on large
 * screens.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- keeps the element that says what it is, such as <nav> or <aside>
  selector: '[dsPhoneSheet]',
  templateUrl: './phone-sheet.html',
  styleUrl: './phone-sheet.scss',
  host: {
    popover: '',
    '[attr.data-from]': 'dsPhoneSheet()',
    '[attr.data-everywhere]': 'everywhere() ? "" : null',
    '(click)': 'closeAfterChoice($event)',
  },
})
export class PhoneSheet {
  /** Where it comes from. `full` covers the screen. */
  readonly dsPhoneSheet = input.required<'bottom' | 'start' | 'end' | 'full'>();
  readonly closeLabel = input.required<string>();
  /** A sheet on large screens too, such as a menu that is always out of the way. */
  readonly everywhere = input(false, { transform: booleanAttribute });

  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const large = this.document.defaultView?.matchMedia?.(LARGE_SCREEN);
      const joinPage = () => this.joinPage();
      large?.addEventListener('change', joinPage);
      destroyRef.onDestroy(() =>
        large?.removeEventListener('change', joinPage),
      );
    });
  }

  protected close(): void {
    this.element.togglePopover?.(false);
  }

  /** A menu that stays open after a choice would cover the new page. */
  protected closeAfterChoice({ target }: Event): void {
    if (target instanceof Element && target.closest('a')) this.close();
  }

  /** An open sheet floats above everything, also where it should be a column. */
  private joinPage(): void {
    if (this.everywhere()) return;
    const focused = this.document.activeElement;
    this.close();
    if (focused instanceof HTMLElement && this.element.contains(focused)) {
      focused.focus();
    }
  }
}

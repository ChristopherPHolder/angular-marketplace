import {
  Component,
  ElementRef,
  booleanAttribute,
  input,
  viewChild,
} from '@angular/core';

/**
 * The bones of a page: a header, the content with something on either side, and a
 * footer. The sides move below the content when there is no room beside it.
 */
@Component({
  selector: 'ds-page-shell',
  templateUrl: './page-shell.html',
  styleUrl: './page-shell.scss',
  host: {
    '[class]': 'width()',
    '[class.sticky-header]': 'stickyHeader()',
  },
})
export class PageShell {
  /** The first thing the keyboard reaches: "Skip to content". */
  readonly skipLabel = input.required<string>();
  /** How wide the content gets at most. */
  readonly width = input<'narrow' | 'normal' | 'wide' | 'full'>('normal');
  readonly stickyHeader = input(false, { transform: booleanAttribute });
  /** Names for the sides, for screen readers. */
  readonly startLabel = input<string>();
  readonly endLabel = input<string>();

  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** Not a link to `#main`: with a `<base>` that would leave the page. */
  protected skip(): void {
    const { nativeElement: main } = this.main();
    main.focus({ preventScroll: true });
    main.scrollIntoView?.();
  }
}

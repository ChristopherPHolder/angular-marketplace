import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Lifts its element above the page, whatever is around it there. It takes no
 * room in the page, so nothing moves when it comes or goes. The server doesn't
 * show it: what covers a page can wait until the page works.
 */
@Directive({ selector: '[blocksFloating]', host: { popover: 'manual' } })
export class StickyBannerFloating {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => element.showPopover?.());
  }
}

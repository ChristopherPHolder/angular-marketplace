import { Directive, ElementRef, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { Entrance, playEntrance } from '@marketplace/core/motion/util';

/**
 * Moves the next page in: `<main [corePageTransition]="'slide'">` around the
 * router outlet. Going back slides the other way. The first page just appears.
 */
@Directive({ selector: '[corePageTransition]' })
export class PageTransition {
  readonly corePageTransition = input<Entrance>('fade');

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let page: string | undefined;
    let isGoingBack = false;

    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          isGoingBack = event.navigationTrigger === 'popstate';
        }
        if (!(event instanceof NavigationEnd)) return;
        const previous = page;
        // A new filter or an anchor is still the same page.
        page = event.urlAfterRedirects.split(/[?#]/)[0];
        if (previous === undefined || previous === page) return;
        playEntrance(element, this.corePageTransition(), {
          from: isGoingBack ? 'left' : 'right',
        });
      });
  }
}

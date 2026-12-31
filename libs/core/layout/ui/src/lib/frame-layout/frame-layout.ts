import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewEncapsulation,
  computed,
  contentChildren,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { injectWhenAlive } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  LayoutRegistry,
  LayoutSlots,
  SLOT_NAMES,
} from '@marketplace/core/layout/util';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { Slot } from '../slot/slot';

/**
 * The market's frame around every page, with its options, one `coreSlot` for each of `header`,
 * `navigation`, `main`, `aside` and `footer`:
 *
 * ```html
 * <core-frame-layout>
 *   <ng-template coreSlot="main"><router-outlet /></ng-template>
 * </core-frame-layout>
 * ```
 *
 * A page the browser draws itself shows once what it asked for is there, as one
 * from the server does. Otherwise each answer would push down what is below it.
 *
 * What is about somebody comes in between the rest once the browser looked up
 * what it remembers. A widget with `data-remembered` holds back itself and what
 * is below it until then, for people the browser remembers something of.
 */
@Component({
  selector: 'core-frame-layout',
  imports: [LayoutOutlet],
  template: `
    <core-layout-outlet
      [name]="'frame/' + name()"
      [layout]="frame()"
      [inputs]="inputs"
      [contents]="contents()"
    />
  `,
  styles: `
    core-frame-layout {
      display: block;
    }
    core-frame-layout.core-gathering main,
    .core-remembers core-frame-layout.core-settling [data-remembered],
    .core-remembers
      core-frame-layout.core-settling
      main
      :has([data-remembered])
      ~ * {
      visibility: hidden;
      /* Whatever is there by then is better than nothing. */
      animation: core-gathered 0s 3s forwards;
    }
    /* As tall as the screen, so what is below it doesn't move. */
    core-frame-layout.core-gathering main {
      min-block-size: 100dvh;
    }
    @keyframes core-gathered {
      to {
        visibility: visible;
      }
    }
  `,
  // The `main` is in the frame, which is somebody else's.
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.core-gathering]': 'isGathering()',
    '[class.core-settling]': 'isSettling()',
  },
})
export class FrameLayout {
  private readonly market = inject(MarketStore);
  private readonly layouts = inject(LayoutRegistry);
  private readonly fixed = contentChildren(Slot);

  protected readonly isGathering = signal(
    isPlatformBrowser(inject(PLATFORM_ID)) &&
      // What the server drew is on the page before it comes to life.
      !inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.isConnected,
  );

  /** From the start, so it is on a page of the server before that comes to life. */
  protected readonly isSettling = signal(true);

  protected readonly name = computed(() => this.market.configuration().frame);
  protected readonly frame = computed(() =>
    this.layouts.find('frame', this.name()),
  );
  private readonly slots = computed<LayoutSlots>(() =>
    Object.fromEntries(
      this.fixed().map((slot) => [slot.coreSlot(), { content: slot.template }]),
    ),
  );
  protected readonly inputs = computed(() => ({
    slots: this.slots(),
    options: this.market.configuration().frameOptions,
  }));
  protected readonly contents = computed(() =>
    SLOT_NAMES.frame.flatMap((name) => this.slots()[name]?.content ?? []),
  );

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const whenAlive = injectWhenAlive();
    const router = inject(Router);
    const settle = () => {
      this.isSettling.set(true);
      void whenAlive().then(() => {
        this.isGathering.set(false);
        this.isSettling.set(false);
      });
    };
    settle();
    let page = '';
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      // Another filter or another part of the same page moves nothing.
      const [path] = event.urlAfterRedirects.split(/[?#]/);
      if (path !== page) settle();
      page = path;
    });
  }
}

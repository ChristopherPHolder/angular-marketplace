import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { ScrollingChoice, choiceFor, scrolling } from './scrolling';

/**
 * For the sections of a page. With `snap` the page comes to rest at their
 * start, and with `pinned-sections` each stays until the next one covers it.
 * A section that is higher than the screen does neither, because its end would
 * be out of reach.
 *
 * To snap, whatever scrolls also needs `scroll-snap-type: y proximity`.
 */
@Directive({
  selector: '[interactionScrollingSection]',
  host: {
    '[style.scroll-snap-align]': "effect() === 'snap' ? 'start' : null",
    '[style.position]': "effect() === 'pinned-sections' ? 'sticky' : null",
    '[style.top]': "effect() === 'pinned-sections' ? '0' : null",
  },
})
export class SectionScrolling {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this section only. */
  readonly given = input<ScrollingChoice | ''>('', {
    alias: 'interactionScrollingSection',
  });
  readonly screen = input<'phone' | 'desktop'>('desktop');

  /** Not known on the server, and then nothing sticks. */
  private readonly fits = signal(false);
  protected readonly effect = computed(() =>
    this.fits()
      ? choiceFor(
          this.screen(),
          this.given() || this.interactions.choice(scrolling),
        )
      : 'normal',
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const view = this.view;
      if (!view) return;
      const measure = () =>
        this.fits.set(
          this.element.nativeElement.offsetHeight <= view.innerHeight,
        );
      measure();
      view.addEventListener('resize', measure);
      const observer = view.ResizeObserver && new view.ResizeObserver(measure);
      observer?.observe(this.element.nativeElement);
      destroyRef.onDestroy(() => {
        view.removeEventListener('resize', measure);
        observer?.disconnect();
      });
    });
  }
}

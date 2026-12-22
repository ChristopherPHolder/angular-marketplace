import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  Service,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { ScrollingChoice, scrolling } from '../scrolling';

/** Lets the page come to rest at sections, for as long as there are any. */
@Service()
export class SnappingPage {
  private readonly root = inject(DOCUMENT).documentElement;
  private sections = 0;

  /** Gives back how to stop. */
  start(): () => void {
    this.sections++;
    this.root.style.setProperty('scroll-snap-type', 'y proximity');
    return () => {
      if (--this.sections === 0) {
        this.root.style.removeProperty('scroll-snap-type');
      }
    };
  }
}

/**
 * For the sections of a page: `<section interactionScrollingSection>`. With
 * `snap` the page comes to rest at their start, and with `pinned-sections` each
 * stays until the next one covers it. A section that is higher than the screen
 * does neither, because its end would be out of reach.
 */
@Directive({
  selector: '[interactionScrollingSection]',
  host: {
    '[style.scroll-snap-align]': "behavior() === 'snap' ? 'start' : null",
    '[style.position]': "behavior() === 'pinned-sections' ? 'sticky' : null",
    '[style.top]': "behavior() === 'pinned-sections' ? '0' : null",
  },
})
export class ScrollingSection {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this section only. */
  readonly interactionScrollingSection = input<ScrollingChoice | ''>('');

  /** Not known on the server, and then nothing sticks. */
  private readonly fits = signal(false);
  protected readonly behavior = computed(() =>
    this.fits()
      ? this.interactionScrollingSection() ||
        this.interactions.choice(scrolling)
      : 'normal',
  );

  constructor() {
    const page = inject(SnappingPage);
    effect((onCleanup) => {
      if (this.behavior() === 'snap') onCleanup(page.start());
    });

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

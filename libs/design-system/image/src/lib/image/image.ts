import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  linkedSignal,
  output,
  viewChild,
} from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';

/**
 * A picture that keeps its place while it loads and says so when it can't.
 * Content replaces the drawing shown for a missing picture.
 */
@Component({
  selector: 'ds-image',
  imports: [Icon],
  templateUrl: './image.html',
  styleUrl: './image.scss',
  host: {
    '[class.loading]': 'state() === "loading"',
    '[class.framed]': 'ratio()',
    '[style.aspect-ratio]': 'ratio()',
    '[style.--fit]': 'fit()',
    '[style.background-image]': 'background()',
  },
})
export class Image {
  /** Leave it out for something without a picture. */
  readonly src = input.required<string | undefined>();
  /** What the picture shows. Empty when it adds nothing to the text around it. */
  readonly alt = input.required<string>();
  /** Such as `4 / 3`. Reserves the space, so nothing jumps. */
  readonly ratio = input<string>();
  readonly fit = input<'cover' | 'contain'>('cover');
  readonly srcset = input<string>();
  readonly sizes = input<string>();
  /** Loads at once. For the picture people came for. */
  readonly priority = input(false);
  /** Address of a tiny version to show until the real one is there. */
  readonly placeholder = input<string>();

  readonly loaded = output<void>();
  readonly failed = output<void>();

  protected readonly state = linkedSignal<
    string | undefined,
    'loading' | 'loaded' | 'failed'
  >({
    source: this.src,
    computation: (src) => (src ? 'loading' : 'failed'),
  });
  protected readonly background = computed(() =>
    this.placeholder() && this.state() === 'loading'
      ? `url(${JSON.stringify(this.placeholder())})`
      : null,
  );
  private readonly image = viewChild<ElementRef<HTMLImageElement>>('image');

  constructor() {
    // A picture from the server can be done before Angular listens to it.
    afterRenderEffect(() => {
      const image = this.image()?.nativeElement;
      if (this.state() !== 'loading' || !image?.complete) return;
      if (image.naturalWidth > 0) this.finish('loaded');
      // Some drawings have no size of their own, so this asks if it is broken.
      else
        image.decode?.().then(
          () => this.finish('loaded'),
          () => image.isConnected && this.finish('failed'),
        );
    });
  }

  protected finish(state: 'loaded' | 'failed'): void {
    if (this.state() === state) return;
    this.state.set(state);
    if (state === 'loaded') this.loaded.emit();
    else this.failed.emit();
  }
}

import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';

export interface VideoCaptions {
  /** A WebVTT file. */
  readonly src: string;
  /** Such as `en`. */
  readonly language: string;
  readonly label: string;
}

/**
 * A video that loads nothing but its poster until someone plays it, and then has the
 * browser's own controls. An `ambient` one is moving decoration without sound.
 */
@Component({
  selector: 'ds-video',
  templateUrl: './video.html',
  styleUrl: './video.scss',
  host: { '[style.aspect-ratio]': 'ratio()' },
})
export class Video {
  readonly src = input.required<string>();
  /** What can be seen in it. */
  readonly label = input.required<string>();
  readonly playLabel = input.required<string>();
  /** For the button that stops an `ambient` video. */
  readonly pauseLabel = input<string>();
  readonly poster = input<string>();
  readonly captions = input<readonly VideoCaptions[]>([]);
  /** Width by height, such as `9 / 16`. */
  readonly ratio = input('16 / 9');
  /** Fill the frame and cut off what doesn't fit, instead of showing all of it. */
  readonly cover = input(false, { transform: booleanAttribute });
  /** Play silently, over and over, while it is on the screen. Needs a `pauseLabel`. */
  readonly ambient = input(false, { transform: booleanAttribute });

  readonly played = output<void>();
  /** It played to the end. */
  readonly finished = output<void>();

  private readonly window = inject(DOCUMENT).defaultView;
  private readonly player =
    viewChild.required<ElementRef<HTMLVideoElement>>('player');

  /** Whether someone, or `ambient`, got it going. A new video starts over. */
  protected readonly started = linkedSignal(() => !this.src());
  protected readonly playing = signal(false);
  /** Paused by the person, so scrolling back to it doesn't start it again. */
  private stopped = false;
  protected readonly preload = computed(() =>
    this.poster() ? 'none' : 'metadata',
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const still = this.window?.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      if (!this.ambient() || still || !this.window?.IntersectionObserver)
        return;
      const observer = new this.window.IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !this.stopped) this.start();
        else this.player().nativeElement.pause();
      });
      observer.observe(this.player().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected play(): void {
    this.start();
    // The button is about to go.
    this.player().nativeElement.focus();
    this.played.emit();
  }

  protected toggle(): void {
    this.stopped = this.playing();
    if (this.stopped) this.player().nativeElement.pause();
    else this.start();
  }

  private start(): void {
    this.started.set(true);
    // Browsers may refuse, for example to save data. The controls are there then.
    this.player()
      .nativeElement.play()
      ?.catch(() => this.started.set(!this.ambient()));
  }
}

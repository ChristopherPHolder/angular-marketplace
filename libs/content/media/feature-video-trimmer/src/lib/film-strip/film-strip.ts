import {
  Component,
  computed,
  inject,
  input,
  output,
  resource,
  signal,
} from '@angular/core';
import { FilmFrames } from '@marketplace/content/media/data-access';
import { FilmPart, momentsOf } from '@marketplace/content/media/util';

const FRAMES = 12;

/**
 * Small pictures of a film side by side, with everything that is cut off in
 * the shade. Pointing at it moves the film there. The slider below does the
 * same for a keyboard, so this is hidden from screen readers.
 */
@Component({
  selector: 'content-film-strip',
  template: `
    <div class="frames">
      @for (moment of moments(); track moment; let index = $index) {
        @if (frames()[index]; as frame) {
          <img alt="" [src]="frame" />
        } @else {
          <span></span>
        }
      }
    </div>
    <span class="cut" [style.inline-size.%]="share(part().from)"></span>
    <span class="cut end" [style.inline-size.%]="100 - share(part().to)"></span>
    <span class="now" [style.inset-inline-start.%]="share(now())"></span>
  `,
  styleUrl: './film-strip.scss',
  host: {
    'aria-hidden': 'true',
    '(pointerdown)': 'point($event)',
    '(pointermove)': '$event.buttons && point($event)',
  },
})
export class FilmStrip {
  readonly address = input.required<string>();
  readonly length = input.required<number>();
  readonly part = input.required<FilmPart>();
  readonly now = input(0);
  readonly pointed = output<number>();

  private readonly source = inject(FilmFrames);
  protected readonly moments = computed(() => momentsOf(this.length(), FRAMES));
  protected readonly frames = signal<readonly string[]>([]);

  constructor() {
    // Each picture shows up as soon as it is there.
    resource({
      params: () => ({ address: this.address(), moments: this.moments() }),
      loader: async ({ params: { address, moments }, abortSignal: signal }) => {
        this.frames.set([]);
        const strip = this.source.strip(address, moments, {
          height: 72,
          signal,
        });
        for await (const frame of strip) {
          if (signal.aborted) return;
          this.frames.update((all) => [...all, frame]);
        }
      },
    });
  }

  protected share(moment: number): number {
    return Math.min(100, (moment / Math.max(this.length(), 0.1)) * 100);
  }

  protected point({ clientX, currentTarget }: PointerEvent): void {
    const strip = currentTarget as HTMLElement;
    const { left, width } = strip.getBoundingClientRect();
    if (!width) return;
    const along = Math.min(1, Math.max(0, (clientX - left) / width));
    const isMirrored = getComputedStyle(strip).direction === 'rtl';
    this.pointed.emit((isMirrored ? 1 - along : along) * this.length());
  }
}

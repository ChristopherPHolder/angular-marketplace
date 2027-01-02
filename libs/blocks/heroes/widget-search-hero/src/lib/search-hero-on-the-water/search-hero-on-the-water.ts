import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { BlockHeading, BlockSearch } from '@marketplace/blocks/parts/ui';
import { ScrolledThrough } from '@marketplace/core/motion/ui';
import { SearchHeroOptions } from '../search-hero-options';
import type { LivingWater, Seascape } from './living-water';

/** Only from the server the page came from. */
const OWN_FILE = /^\/(?!\/)[\w./-]+$/;
/** A few blurred pixels, written in the options themselves. */
const PREVIEW = /^data:image\/webp;base64,[\w+/=]+$/;

/**
 * A photo of the sea as large as the window, with the question on it. Once the
 * page has time, the sea in the photo starts to move, and who scrolls on dives
 * into it. Who wants less movement, saves data or has an old browser sees the
 * photo.
 */
@Component({
  selector: 'blocks-search-hero-on-the-water',
  imports: [BlockHeading, BlockSearch, ScrolledThrough],
  templateUrl: './search-hero-on-the-water.html',
  styleUrl: './search-hero-on-the-water.scss',
  host: {
    'data-under-the-header': '',
    'data-search-below': '',
    '(pointermove)': 'touch($event)',
  },
})
export class SearchHeroOnTheWater {
  readonly options = input.required<SearchHeroOptions>();

  protected readonly picture = computed(() => ownFile(this.options().picture));
  protected readonly tallPicture = computed(() =>
    ownFile(this.options().tallPicture),
  );
  protected readonly preview = computed(() => asImage(this.options().preview));
  protected readonly tallPreview = computed(
    () => asImage(this.options().tallPreview) ?? this.preview(),
  );
  protected readonly isMoving = signal(false);

  private readonly view = inject(DOCUMENT).defaultView;
  private readonly photo = viewChild<ElementRef<HTMLImageElement>>('photo');
  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly track = viewChild(ScrolledThrough);
  private readonly water = signal<LivingWater | undefined>(undefined);
  private isGone = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.isGone = true;
      this.water()?.stop();
    });
    effect(() => this.water()?.dive(this.track()?.progress() ?? 0));
    afterNextRender(() => void this.wake());
  }

  protected touch({ clientX, clientY }: PointerEvent): void {
    const box = this.canvas()?.nativeElement.getBoundingClientRect();
    if (!box?.width) return;
    this.water()?.touch(
      (clientX - box.left) / box.width,
      (clientY - box.top) / box.height,
    );
  }

  private async wake(): Promise<void> {
    const photo = this.photo()?.nativeElement;
    const canvas = this.canvas()?.nativeElement;
    if (!photo || !canvas || !this.view || !wantsMovement(this.view)) return;
    try {
      await photo.decode();
    } catch {
      return;
    }
    await quiet(this.view);
    const { startWater } = await import('./living-water');
    if (this.isGone) return;
    this.water.set(startWater(canvas, photo, this.seascape(photo)));
    this.isMoving.set(!!this.water());
  }

  private seascape({ currentSrc }: HTMLImageElement): Seascape {
    const { boat, horizon, tallBoat } = this.options();
    const tall = this.tallPicture();
    const isTall = !!tall && currentSrc.endsWith(tall);
    return {
      // As `object-position` has it.
      focus: isTall ? [0.5, 0.5] : [0.6, 0.62],
      horizon,
      boat: placeOf(isTall ? tallBoat : boat),
    };
  }
}

const ownFile = (address: string) =>
  OWN_FILE.test(address) ? address : undefined;

const asImage = (preview: string) =>
  PREVIEW.test(preview) ? `url(${preview})` : undefined;

/** `0.82 0.6 0.14`. Nothing when it is anything else. */
function placeOf(words: string): Seascape['boat'] {
  const [left, waterline, half] = words.trim().split(/\s+/).map(Number);
  return [left, waterline, half].every((share) => share > 0 && share < 1)
    ? [left, waterline, half]
    : undefined;
}

function wantsMovement(view: Window): boolean {
  const { connection } = view.navigator as Navigator & {
    readonly connection?: { readonly saveData?: boolean };
  };
  return (
    typeof IntersectionObserver !== 'undefined' &&
    !connection?.saveData &&
    !view.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/** Until the page has nothing more important to do. */
function quiet(view: Window): Promise<void> {
  return new Promise((resolve) => {
    // Safari doesn't have it.
    if (view.requestIdleCallback) {
      view.requestIdleCallback(() => resolve(), { timeout: 1500 });
    } else {
      view.setTimeout(resolve, 300);
    }
  });
}

import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  model,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Corner, Crop, largestCrop, moveCrop, resizeCrop } from './crop';

/** For an arrow key, and with Shift. Shares of the picture. */
const STEP = 0.01;
const LARGE_STEP = 0.1;

const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

interface Pull {
  readonly corner?: Corner;
  readonly from: Crop;
  readonly x: number;
  readonly y: number;
}

/**
 * Chooses the part of a picture to keep, by dragging or with the arrow keys.
 * `toBlob()` gives that part as a new picture.
 */
@Component({
  selector: 'ds-image-cropper',
  templateUrl: './image-cropper.html',
  styleUrl: './image-cropper.scss',
  host: {
    '(pointermove)': 'pull($event)',
    '(pointerup)': 'pulling.set(null)',
    '(pointercancel)': 'pulling.set(null)',
  },
})
export class ImageCropper {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
  /** Width divided by height of the result, such as `4 / 3`. Free when left out. */
  readonly ratio = input<number>();
  /** Shares of the picture, from 0 to 1. Starts as large as possible. */
  readonly crop = model<Crop>();
  /** Name the two handles for the keyboard, such as "Move the frame". */
  readonly moveLabel = input.required<string>();
  readonly resizeLabel = input.required<string>();

  protected readonly placeId = inject(UniqueIds).next('ds-image-cropper');
  protected readonly corners: readonly Corner[] = [
    { right: false, bottom: false },
    { right: true, bottom: false },
    { right: false, bottom: true },
  ];
  protected readonly bottomRight: Corner = { right: true, bottom: true };
  protected readonly pulling = signal<Pull | null>(null);
  private readonly pictureRatio = signal(1);
  /** The ratio in shares of the picture, which isn't a square itself. */
  private readonly shape = computed(() => {
    const ratio = this.ratio();
    return ratio && ratio / this.pictureRatio();
  });
  protected readonly current = computed(
    () => this.crop() ?? largestCrop(this.shape()),
  );
  protected readonly place = computed(() => {
    const { x, y, width, height } = this.current();
    const percent = (share: number) => `${Math.round(share * 100)}%`;
    return `${percent(x)}, ${percent(y)}, ${percent(width)} × ${percent(height)}`;
  });

  private readonly picture =
    viewChild.required<ElementRef<HTMLImageElement>>('picture');

  constructor() {
    // A picture from the server can be there before Angular listens to it.
    afterNextRender(() => this.measure());
  }

  /**
   * Draws the chosen part, no longer than `longest` pixels on a side. Pictures
   * from another address need its permission (CORS), or browsers refuse.
   */
  toBlob(type = 'image/jpeg', longest = 2048): Promise<Blob | null> {
    const picture = this.picture().nativeElement;
    const { naturalWidth, naturalHeight } = picture;
    const { x, y, width, height } = this.current();
    const from = {
      width: width * naturalWidth,
      height: height * naturalHeight,
    };
    const scale = Math.min(1, longest / Math.max(from.width, from.height));
    const canvas = picture.ownerDocument.createElement('canvas');
    canvas.width = Math.round(from.width * scale);
    canvas.height = Math.round(from.height * scale);
    canvas
      .getContext('2d')
      ?.drawImage(
        picture,
        x * naturalWidth,
        y * naturalHeight,
        from.width,
        from.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    return new Promise((resolve) => canvas.toBlob(resolve, type, 0.9));
  }

  protected measure(): void {
    const { naturalWidth, naturalHeight } = this.picture().nativeElement;
    if (naturalWidth && naturalHeight) {
      this.pictureRatio.set(naturalWidth / naturalHeight);
    }
  }

  protected press(event: KeyboardEvent, corner?: Corner): void {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    const step = event.shiftKey ? LARGE_STEP : STEP;
    this.change(this.current(), arrow[0] * step, arrow[1] * step, corner);
  }

  protected grab(event: PointerEvent, corner?: Corner): void {
    if (event.button !== 0) return;
    const handle = event.target as HTMLElement;
    handle.setPointerCapture?.(event.pointerId);
    this.pulling.set({
      corner,
      from: this.current(),
      x: event.clientX,
      y: event.clientY,
    });
  }

  protected pull(event: PointerEvent): void {
    const pulling = this.pulling();
    if (!pulling) return;
    const { width, height } =
      this.picture().nativeElement.getBoundingClientRect();
    if (!width || !height) return;
    this.change(
      pulling.from,
      (event.clientX - pulling.x) / width,
      (event.clientY - pulling.y) / height,
      pulling.corner,
    );
  }

  private change(from: Crop, right: number, down: number, corner?: Corner) {
    this.crop.set(
      corner
        ? resizeCrop(from, corner, right, down, this.shape())
        : moveCrop(from, right, down),
    );
  }
}

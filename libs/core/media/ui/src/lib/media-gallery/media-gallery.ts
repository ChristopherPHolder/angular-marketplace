import {
  Component,
  ElementRef,
  computed,
  input,
  linkedSignal,
  output,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture, PictureSizes } from '@marketplace/core/media/util';
import { MediaImage } from '../media-image/media-image';

/**
 * Pictures of one thing. With little room people swipe through them, with more
 * they get thumbnails and arrows.
 */
@Component({
  selector: 'core-media-gallery',
  imports: [MediaImage, TextPipe],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.scss',
})
export class MediaGallery {
  /** What the pictures are of. */
  readonly label = input.required<string>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly sizes = input<PictureSizes>({ phone: '100vw', desktop: '60vw' });
  readonly ratio = input('4 / 3');

  /** Somebody wants to see this one larger. */
  readonly opened = output<number>();

  protected readonly current = linkedSignal<readonly Picture[], number>({
    source: this.pictures,
    computation: () => 0,
  });
  protected readonly last = computed(() => this.pictures().length - 1);
  protected readonly thumbnail: PictureSizes = {
    phone: '80px',
    desktop: '80px',
  };
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected show(index: number): void {
    const { nativeElement: track } = this.track();
    this.current.set(index);
    // Not every environment can scroll; the current one is right anyway.
    track.children[index]?.scrollIntoView?.({
      block: 'nearest',
      inline: 'start',
    });
  }

  /** Swiping: whichever picture takes the most room is the current one. */
  protected follow(): void {
    const { scrollLeft, clientWidth } = this.track().nativeElement;
    if (!clientWidth) return;
    // Languages from right to left scroll with negative numbers.
    const index = Math.round(Math.abs(scrollLeft) / clientWidth);
    this.current.set(Math.min(index, this.last()));
  }
}

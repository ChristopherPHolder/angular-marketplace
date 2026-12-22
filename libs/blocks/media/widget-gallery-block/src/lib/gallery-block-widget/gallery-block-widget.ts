import { Component, computed, inject, signal } from '@angular/core';
import { MediaStore } from '@marketplace/blocks/media/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { GalleryBlockMosaic } from '../gallery-block-mosaic/gallery-block-mosaic';
import {
  GalleryBlockOptions,
  readGalleryBlockOptions,
} from '../gallery-block-options';
import { GalleryBlockStrip } from '../gallery-block-strip/gallery-block-strip';

/** Several pictures together. A press shows one over the whole screen. */
@Component({
  selector: 'blocks-gallery-block-widget',
  imports: [GalleryBlockMosaic, GalleryBlockStrip, Lightbox, TextPipe],
  template: `@switch (design) {
      @case ('strip') {
        <blocks-gallery-block-strip
          [options]="options"
          [pictures]="pictures()"
          (opened)="open($event)"
        />
      }
      @default {
        <blocks-gallery-block-mosaic
          [options]="options"
          [pictures]="pictures()"
          (opened)="open($event)"
        />
      }
    }
    <ds-lightbox
      [pictures]="pictures()"
      [(open)]="isOpen"
      [(index)]="index"
      [label]="'Pictures' | text"
      [closeLabel]="'Close' | text"
      [previousLabel]="'Previous picture' | text"
      [nextLabel]="'Next picture' | text"
    />`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class GalleryBlockWidget {
  private readonly widget = injectWidget<GalleryBlockOptions>();
  private readonly store = inject(MediaStore);
  protected readonly design = this.widget.design ?? 'mosaic';
  protected readonly options = readGalleryBlockOptions(this.widget.options);
  private readonly newestPage = this.store.listings(() =>
    this.options.pictures.length
      ? undefined
      : { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 6 },
  );
  protected readonly newest = computed(() =>
    this.newestPage.hasValue() ? (this.newestPage.value()?.items ?? []) : [],
  );
  /** The market's own, or else those of the newest listings. */
  protected readonly pictures = computed((): readonly Picture[] =>
    this.options.pictures.length
      ? this.options.pictures.map(({ address, shows }) => ({
          src: address,
          alt: shows,
          width: 1600,
          height: 1200,
        }))
      : this.newest().flatMap(({ pictures }) => pictures.slice(0, 1)),
  );

  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

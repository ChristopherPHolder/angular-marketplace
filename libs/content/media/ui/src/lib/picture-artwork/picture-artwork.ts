import { Component, computed, inject, input } from '@angular/core';
import { Size } from '@marketplace/toolkit/geometry';
import { UniqueIds } from '@marketplace/toolkit/ids';
import {
  Part,
  PLAIN_LOOK,
  PictureEdit,
  colorMatrix,
  isSameLook,
  placePicture,
  turnedSize,
} from '@marketplace/content/media/util';
import { shapeOf } from './mark-shape';

/**
 * A picture with everything that was done to it. The preview and the file that
 * is saved are drawn by this same SVG, so they can't differ.
 */
@Component({
  // It has to be an SVG element.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'svg[contentPictureArtwork]',
  templateUrl: './picture-artwork.svg',
  host: {
    xmlns: 'http://www.w3.org/2000/svg',
    '[attr.viewBox]': 'viewBox()',
    preserveAspectRatio: 'none',
  },
})
export class PictureArtwork {
  /** Where the file is. */
  readonly source = input.required<string>({ alias: 'contentPictureArtwork' });
  /** Of the file, in pixels. */
  readonly size = input.required<Size>();
  readonly edit = input.required<PictureEdit>();
  /** What to show, in shares of the turned picture. What is left after cutting without it. */
  readonly part = input<Part>();

  protected readonly id = inject(UniqueIds).next('content-picture-artwork');
  protected readonly turned = computed(() =>
    turnedSize(this.edit(), this.size()),
  );
  protected readonly viewBox = computed(() => {
    const { width, height } = this.turned();
    const part = this.part() ?? this.edit().crop;
    return [
      part.x * width,
      part.y * height,
      part.width * width,
      part.height * height,
    ]
      .map((number) => Number(number.toFixed(3)))
      .join(' ');
  });
  protected readonly transform = computed(() =>
    placePicture(this.edit(), this.size()),
  );
  protected readonly matrix = computed(() => {
    const { look } = this.edit();
    return isSameLook(look, PLAIN_LOOK)
      ? undefined
      : colorMatrix(look).join(' ');
  });
  private readonly shapes = computed(() =>
    this.edit().marks.map((mark) => shapeOf(mark, this.turned())),
  );
  protected readonly hidden = computed(() =>
    this.shapes().filter(({ mark }) => mark.kind === 'hide'),
  );
  protected readonly drawn = computed(() =>
    this.shapes().filter(({ mark }) => mark.kind !== 'hide'),
  );
  /** So strong that nobody can read what is behind it. */
  protected readonly blur = computed(
    () => Math.max(this.size().width, this.size().height) * 0.03,
  );
}

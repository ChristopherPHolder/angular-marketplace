import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Lightbox } from '@marketplace/design-system/lightbox';

/** Pictures side by side. Each opens large, and people go on from there. */
@Component({
  selector: 'core-block-gallery',
  imports: [Lightbox, MediaImage, TextPipe],
  template: `
    <ul [style.--columns]="columns()">
      @for (picture of pictures(); track $index) {
        <li>
          <button
            type="button"
            [attr.aria-label]="
              'Show {what} large' | text: { what: picture.alt }
            "
            (click)="open($index)"
          >
            <core-media-image ratio="1" [picture]="picture" />
          </button>
        </li>
      }
    </ul>
    @defer (when isOpen()) {
      <ds-lightbox
        [pictures]="pictures()"
        [(open)]="isOpen"
        [(index)]="index"
        [label]="'Pictures' | text"
        [closeLabel]="'Close' | text"
        [previousLabel]="'Previous picture' | text"
        [nextLabel]="'Next picture' | text"
      />
    }
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(min(2, var(--columns)), minmax(0, 1fr));
      gap: calc(var(--space, 4px) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    @container (width >= 36rem) {
      ul {
        grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      }
    }
    button {
      display: block;
      inline-size: 100%;
      padding: 0;
      overflow: clip;
      border: 0;
      border-radius: var(--radius);
      background: none;
      cursor: zoom-in;
    }
    button:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
  `,
})
export class BlockGallery {
  readonly pictures = input.required<readonly Picture[]>();
  readonly columns = input.required<number>();

  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

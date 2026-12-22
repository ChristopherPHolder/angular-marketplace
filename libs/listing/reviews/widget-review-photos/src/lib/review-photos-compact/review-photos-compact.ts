import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';

/** Three small ones, and how many more there are. */
@Component({
  selector: 'listing-review-photos-compact',
  imports: [Button, MediaImage, TextPipe],
  template: `<ul>
      @for (picture of pictures().slice(0, 3); track $index) {
        <li>
          <button
            type="button"
            [attr.aria-label]="
              'Show picture {number} in full screen'
                | text: { number: $index + 1 }
            "
            (click)="opened.emit($index)"
          >
            <core-media-image
              ratio="1"
              [picture]="picture"
              [sizes]="{ phone: '20vw', desktop: '5rem' }"
            />
          </button>
        </li>
      }
    </ul>
    <button
      type="button"
      dsButton
      variant="ghost"
      size="small"
      (click)="opened.emit(0)"
    >
      {{ 'All {count} pictures' | text: { count: pictures().length } }}
    </button>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    ul {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    li {
      inline-size: 4.5rem;
    }
    li button {
      display: block;
      inline-size: 100%;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
  `,
})
export class ReviewPhotosCompact {
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}

import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';

/** Every side at once, for who wants to compare them. */
@Component({
  selector: 'listing-view360-all-sides',
  imports: [MediaImage, TextPipe],
  template: `<ol>
    @for (picture of pictures(); track $index) {
      <li>
        <core-media-image
          ratio="4 / 3"
          [picture]="picture"
          [sizes]="{ phone: '50vw', desktop: '20vw' }"
        />
        <span>{{ 'Side {number}' | text: { number: $index + 1 } }}</span>
      </li>
    }
  </ol>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    span {
      display: block;
      padding: calc(var(--space) * 2);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class View360AllSides {
  readonly pictures = input.required<readonly Picture[]>();
}

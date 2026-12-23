import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { LiveShow } from '@marketplace/entities/live-show/model';
import { LiveShowTitlePipe } from '@marketplace/entities/live-show/ui';

/** Tells one of the live shows from the others. */
@Component({
  selector: 'live-my-shows-page-item',
  imports: [Image, LiveShowTitlePipe],
  template: `<ds-image [src]="liveShow().cover?.src" alt="" />
    <div>
      <strong>{{ liveShow() | liveShowTitle }}</strong>
      <small>
        <span>{{ liveShow().userName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class MyShowsPageItem {
  readonly liveShow = input.required<LiveShow>();
}

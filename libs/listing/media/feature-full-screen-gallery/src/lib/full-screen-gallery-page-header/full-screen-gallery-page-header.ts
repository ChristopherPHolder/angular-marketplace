import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** What this page is for. */
@Component({
  selector: 'listing-full-screen-gallery-page-header',
  imports: [TextPipe],
  template: `<header class="intro">
    <h1>{{ 'Full-screen gallery' | text }}</h1>
    <p>{{ 'Every picture and video, as large as your screen.' | text }}</p>
  </header>`,
  styles: `
    .intro {
      display: grid;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 6);
    }
    h1,
    .intro p {
      margin: 0;
    }
    h1 {
      font-family: var(--font-heading);
      font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem);
      line-height: 1.15;
    }
    .intro p {
      max-inline-size: 65ch;
      color: var(--color-text-muted);
    }
  `,
})
export class FullScreenGalleryPageHeader {}

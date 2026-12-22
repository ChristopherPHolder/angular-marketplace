import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-story-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'hero hero hero' 60vh
        '. words .' 240px
        '. cards .' 1fr
        / 1fr minmax(0, 1200px) 1fr
      "
      phone="
        'hero hero hero' 55vh
        '. words .' 160px
        '. cards .' 1fr
        / calc(var(--space) * 4) 1fr calc(var(--space) * 4)
      "
      [looks]="{ words: 'lines', cards: 'cards' }"
      [gap]="8"
    />
  `,
})
export class StorySkeleton {}

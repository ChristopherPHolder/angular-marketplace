import { Component } from '@angular/core';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'blocks-sticky-banner-skeleton',
  template: `<span hidden></span>`,
})
export class StickyBannerSkeleton {}

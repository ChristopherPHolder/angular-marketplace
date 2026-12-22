import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-magazine-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'cover stories' 60dvh 'main stories' 1fr / 2fr 1fr"
      phone="'cover' 125vw 'stories' 1fr / 100%"
      [gap]="8"
      [looks]="{ stories: 'lines', main: 'cards' }"
    />
  `,
})
export class MagazineSkeleton {}

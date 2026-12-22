import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
} from '@angular/core';

/** What a slide needs to know about the swiper it is in. */
export interface SlidePositions {
  /** Such as `3 / 10`, which reads the same in every language. */
  positionOf(slide: SwiperSlide): string;
}

export const SLIDE_POSITIONS = new InjectionToken<SlidePositions>(
  'SLIDE_POSITIONS',
);

@Component({
  selector: 'ds-swiper-slide',
  template: '<ng-content />',
  styleUrl: './swiper-slide.scss',
  host: { role: 'group', '[attr.aria-label]': 'position()' },
})
export class SwiperSlide {
  private readonly swiper = inject(SLIDE_POSITIONS);

  readonly element: HTMLElement = inject(ElementRef).nativeElement;

  protected readonly position = computed(() => this.swiper.positionOf(this));
}

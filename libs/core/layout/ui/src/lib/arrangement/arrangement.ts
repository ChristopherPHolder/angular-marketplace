import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  booleanAttribute,
  contentChild,
  inject,
  input,
  linkedSignal,
  numberAttribute,
} from '@angular/core';
import { RxFor } from '@rx-angular/template/for';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Each } from '../each/each';

/**
 * The ways to place several things of one kind:
 *
 * - `grid`: beside each other, as many as fit
 * - `large-tiles`: few beside each other, with room for their pictures
 * - `mosaic`: tiles of different sizes, the first one large
 * - `masonry`: columns without gaps, for pictures of every shape
 * - `wall`: edge to edge
 * - `rows`: below each other, for rows that draw the line below them
 * - `carousel`: on to the side, a few at a time
 */
export type ArrangementName =
  | 'grid'
  | 'large-tiles'
  | 'mosaic'
  | 'masonry'
  | 'wall'
  | 'rows'
  | 'carousel';

/**
 * Several things in one of the usual arrangements. Says how one of them looks,
 * and nothing about where it goes:
 *
 * ```html
 * <core-arrangement like="carousel" [label]="'Guides' | text">
 *   <entity-guide-card *coreEach="let guide of guides()" [guide]="guide" />
 * </core-arrangement>
 * ```
 */
@Component({
  selector: 'core-arrangement',
  imports: [MovingList, NgTemplateOutlet, RxFor, Swiper, SwiperSlide, TextPipe],
  templateUrl: './arrangement.html',
  styleUrl: './arrangement.scss',
})
export class Arrangement {
  readonly like = input<ArrangementName>('grid');
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  /** For cards with little on them, so that two fit beside each other on a phone. */
  readonly small = input(false, { transform: booleanAttribute });
  /** For a fixed number of them: a grid with columns that leave nobody alone in the last row. */
  readonly even = input(false, { transform: booleanAttribute });

  /** For a grid: how many columns it has where there is room. Without it, as many as fit. */
  readonly columns = input(0, { transform: numberAttribute });

  /** For a carousel in a narrow place: one at a time, and nothing of the next. */
  readonly single = input(false, { transform: booleanAttribute });

  protected readonly each =
    contentChild.required<Each<{ readonly id: string }>>(Each);

  /** What the browser draws itself isn't on the page yet while it is made. */
  private readonly isFromServer =
    isPlatformBrowser(inject(PLATFORM_ID)) &&
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.isConnected;

  /**
   * What the server drew comes to life one after the other, and more of the
   * same is drawn like that, so the page answers in between. Anything else at
   * once: what moves to a new place has to be there to move.
   */
  protected readonly drawing = linkedSignal<
    readonly { readonly id: string }[],
    'normal' | 'native'
  >({
    source: () => this.each().coreEachOf(),
    computation: (items, before) => {
      const inSteps = before
        ? before.source.length > 0 &&
          items.length > before.source.length &&
          before.source.every(({ id }, index) => id === items[index].id)
        : this.isFromServer;
      return inSteps ? 'normal' : 'native';
    },
  });
}

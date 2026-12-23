import { Component, input, output } from '@angular/core';
import { FadingEdges, ScrollPosition } from '../fading-edges/fading-edges';

/**
 * Scrolls what doesn't fit, and fades out the edges behind which there is more.
 * Give it a height, or a parent with one, to scroll up and down.
 */
@Component({
  selector: 'ds-scroll-area',
  imports: [FadingEdges],
  template: `
    <div
      dsFadingEdges
      #edges="dsFadingEdges"
      class="viewport"
      [orientation]="orientation()"
      [attr.role]="label() ? 'region' : null"
      [attr.aria-label]="label()"
      [attr.tabindex]="edges.overflows() ? 0 : null"
      (moved)="follow($event)"
    >
      <div class="content"><ng-content /></div>
    </div>
  `,
  styleUrl: './scroll-area.scss',
  host: { '[class]': 'orientation()' },
})
export class ScrollArea {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  /** What is inside, for screen readers. */
  readonly label = input<string>();
  /** How many pixels before the end `reachedEnd` fires. */
  readonly endMargin = input(200);
  /**
   * The end is close: the moment to load more. It fires again once the content grew,
   * also when it is still too short to scroll.
   */
  readonly reachedEnd = output<void>();

  private lengthAtEnd = -1;

  protected follow({ after, length }: ScrollPosition): void {
    if (after <= this.endMargin() && length !== this.lengthAtEnd) {
      this.lengthAtEnd = length;
      this.reachedEnd.emit();
    }
  }
}

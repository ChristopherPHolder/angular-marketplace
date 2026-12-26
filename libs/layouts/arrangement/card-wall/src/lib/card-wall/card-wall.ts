import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { CARD_WALL_OPTIONS } from '../card-wall-options';

/**
 * Cards in full rows, the ones that come first in the configuration first. One
 * that has nothing to say leaves its place to the next, and what doesn't fit in
 * the rows any more isn't there. So a page starts with what is about somebody
 * and is just as full for people who are new. On a phone it is one row to swipe.
 */
@Component({
  selector: 'layout-card-wall',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    <div
      class="cards"
      [attr.data-rows]="options().rows"
      [style.--gap]="distances[options().gap]"
      [attr.data-previous]="'Previous' | text"
      [attr.data-next]="'Next' | text"
    >
      @for (item of items(); track item.id) {
        <div class="card">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './card-wall.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CardWall {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(CARD_WALL_OPTIONS.standard, {
    transform: CARD_WALL_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
}

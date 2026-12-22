import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { BOARD_OPTIONS } from '../board-options';

/**
 * The board fills the window from edge to edge and moves sideways, with the
 * details at the end. On a phone one column is there at a time, with the next one
 * peeking in, and the details come up from the bottom.
 */
@Component({
  selector: 'layout-workspace-board',
  imports: [Button, Icon, NgTemplateOutlet, Only, SwipeArea, TextPipe],
  templateUrl: './board.html',
  styleUrl: './board.scss',
  host: { '[class.detail-open]': 'detailOpen()' },
})
export class Board {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(BOARD_OPTIONS.standard, {
    transform: BOARD_OPTIONS.read,
  });

  protected readonly detailOpen = linkedSignal(() => this.options().detailOpen);

  protected move(board: HTMLElement, screens: number): void {
    board.scrollBy?.({
      left: screens * board.clientWidth * 0.7,
      behavior: 'smooth',
    });
  }
}

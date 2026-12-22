import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readBoardOptions } from '../board-options';

/** The board fills the window from edge to edge and moves sideways. Details slide in at the end. */
@Component({
  selector: 'layout-workspace-board-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './board-desktop.html',
  styleUrl: './board-desktop.scss',
})
export class BoardDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBoardOptions(this.options()),
  );
  protected readonly detailOpen = linkedSignal(
    () => this.settings().detailOpen,
  );

  protected move(board: HTMLElement, screens: number): void {
    board.scrollBy?.({
      left: screens * board.clientWidth * 0.7,
      behavior: 'smooth',
    });
  }
}

import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readBoardOptions } from '../board-options';

/** One column of the board at a time, with the next one peeking in. Details come up from the bottom. */
@Component({
  selector: 'layout-workspace-board-phone',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './board-phone.html',
  styleUrl: './board-phone.scss',
})
export class BoardPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBoardOptions(this.options()),
  );
  protected readonly detailOpen = linkedSignal(
    () => this.settings().detailOpen,
  );
}

import { Component, ElementRef, inject, input, output } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

export type TooltipPlacement = 'top' | 'bottom' | 'start' | 'end';

/** Distance to what it describes, and to the edges of the screen. */
const GAP = 8;

/** The bubble itself. `dsTooltip` on a button or link creates and places it. */
@Component({
  selector: 'ds-tooltip',
  template: '{{ text() }}',
  styleUrl: './tooltip.scss',
  host: {
    role: 'tooltip',
    '[id]': 'id',
    '(pointerenter)': 'entered.emit()',
    '(pointerleave)': 'left.emit()',
  },
})
export class Tooltip {
  readonly text = input.required<string>();
  readonly entered = output<void>();
  readonly left = output<void>();

  readonly id = inject(UniqueIds).next('ds-tooltip');
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;

  /** Shows it next to something, on the other side if there is no room. */
  show(anchor: HTMLElement, placement: TooltipPlacement): void {
    // Above everything, dialogs included, where the browser can.
    if (this.element.showPopover) {
      this.element.popover = 'manual';
      this.element.showPopover();
    }
    const { defaultView, documentElement } = this.element.ownerDocument;
    const { clientWidth, clientHeight } = documentElement;
    const { offsetWidth: width, offsetHeight: height } = this.element;
    const box = anchor.getBoundingClientRect();
    const middleX = box.left + (box.width - width) / 2;
    const middleY = box.top + (box.height - height) / 2;
    const above = box.top - height - GAP;
    const below = box.bottom + GAP;
    const left = box.left - width - GAP;
    const right = box.right + GAP;

    const rightToLeft =
      defaultView?.getComputedStyle(anchor).direction === 'rtl';
    const toTheLeft = (placement === 'start') !== rightToLeft;
    const [x, y] =
      placement === 'top'
        ? [middleX, above < GAP ? below : above]
        : placement === 'bottom'
          ? [middleX, below + height > clientHeight - GAP ? above : below]
          : toTheLeft
            ? [left < GAP ? right : left, middleY]
            : [right + width > clientWidth - GAP ? left : right, middleY];

    this.element.style.left = `${clamp(x, clientWidth - width - GAP)}px`;
    this.element.style.top = `${clamp(y, clientHeight - height - GAP)}px`;
  }
}

function clamp(value: number, most: number): number {
  return Math.max(GAP, Math.min(value, most));
}

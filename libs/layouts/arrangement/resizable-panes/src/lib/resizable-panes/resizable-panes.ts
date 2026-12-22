import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PaneLine, paneLines } from '../pane-lines';
import {
  RESIZABLE_PANES_DEFAULTS,
  readResizablePanesOptions,
} from '../resizable-panes-options';

/**
 * Panes with lines between them to drag. Each line is the thumb of a native slider,
 * so the browser takes care of the keyboard, of touch and of right-to-left text.
 * In a narrow place the same panes are a row to swipe.
 */
@Component({
  selector: 'layout-resizable-panes',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './resizable-panes.html',
  styleUrl: './resizable-panes.scss',
})
export class ResizablePanes {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(RESIZABLE_PANES_DEFAULTS, {
    transform: readResizablePanesOptions,
  });

  protected readonly smallest = computed(() =>
    Math.min(this.options().smallest, 100 / this.items().length),
  );
  /** Until someone drags a line. The others share what the first one leaves. */
  protected readonly sizes = linkedSignal<readonly number[]>(() => {
    const others = this.items().length - 1;
    const most = 100 - this.smallest() * others;
    const first = others ? Math.min(most, this.options().first) : 100;
    const share = (100 - first) / others;
    return this.items().map((_, index) => (index ? share : first));
  });
  protected readonly lines = computed(() =>
    paneLines(this.items(), this.sizes(), this.smallest()),
  );

  protected move({ before, after, together }: PaneLine, event: Event): void {
    const size = (event.target as HTMLInputElement).valueAsNumber;
    this.sizes.set(
      this.sizes()
        .with(before, size)
        .with(after, together - size),
    );
  }
}

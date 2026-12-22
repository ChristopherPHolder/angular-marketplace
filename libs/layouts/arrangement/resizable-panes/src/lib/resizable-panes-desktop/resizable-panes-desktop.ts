import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { moveLine, startSizes } from '../pane-sizes';
import { readResizablePanesOptions } from '../resizable-panes-options';

const STEP = 5;

let instances = 0;

/**
 * Panes with lines between them to drag. The arrow keys move a line too,
 * and so do two small buttons, for people who can't drag.
 */
@Component({
  selector: 'layout-resizable-panes-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './resizable-panes-desktop.html',
  styleUrl: './resizable-panes-desktop.scss',
})
export class ResizablePanesDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readResizablePanesOptions(this.options()),
  );
  protected readonly id = `layout-resizable-panes-${instances++}`;
  protected readonly step = STEP;
  private readonly start = computed(() => {
    const { sizes, smallest } = this.settings();
    return startSizes(this.items().length, sizes, smallest);
  });
  protected readonly sizes = linkedSignal(() => this.start());
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private dragging?: {
    readonly from: number;
    readonly sizes: readonly number[];
  };

  protected move(line: number, by: number, sizes = this.sizes()): void {
    this.sizes.set(moveLine(sizes, line, by, this.settings().smallest));
  }

  protected reset(): void {
    this.sizes.set(this.start());
  }

  protected press(line: number, event: KeyboardEvent): void {
    const by = { ArrowLeft: -STEP, ArrowRight: STEP, Home: -100, End: 100 }[
      event.key
    ];
    if (by === undefined && event.key !== 'Enter') return;
    event.preventDefault();
    if (by === undefined) this.reset();
    else this.move(line, by);
  }

  protected grab(event: PointerEvent): void {
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    this.dragging = { from: event.clientX, sizes: this.sizes() };
  }

  protected drag(line: number, event: PointerEvent): void {
    const width = this.host.clientWidth;
    if (!this.dragging || !width) return;
    const moved = ((event.clientX - this.dragging.from) / width) * 100;
    this.move(line, moved, this.dragging.sizes);
  }

  protected drop(): void {
    this.dragging = undefined;
  }
}

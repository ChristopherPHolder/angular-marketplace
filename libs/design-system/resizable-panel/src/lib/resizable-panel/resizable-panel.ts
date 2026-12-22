import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** How far one press of an arrow key goes. With Shift it goes five times as far. */
const KEY_STEP = 10;

/** A side panel people make as wide as they like, by its edge. */
@Component({
  selector: 'ds-resizable-panel',
  template: `
    <div class="content" [id]="contentId"><ng-content /></div>
    <!-- A separator that moves is a control, and the keyboard reaches it. -->
    <div
      class="handle"
      role="separator"
      aria-orientation="vertical"
      [attr.tabindex]="disabled() ? null : 0"
      [attr.aria-label]="label()"
      [attr.aria-controls]="contentId"
      [attr.aria-valuenow]="shownSize()"
      [attr.aria-valuemin]="min()"
      [attr.aria-valuemax]="max()"
      (pointerdown)="start($event)"
      (pointermove)="drag($event)"
      (pointerup)="stop()"
      (pointercancel)="stop()"
      (keydown)="resizeWithKeys($event)"
      (dblclick)="reset()"
    ></div>
  `,
  styleUrl: './resizable-panel.scss',
  host: {
    '[class.at-start]': 'edge() === "start"',
    '[class.dragging]': 'grabbed()',
    '[class.disabled]': 'disabled()',
    '[style.inline-size.px]': 'shownSize()',
  },
})
export class ResizablePanel {
  /** How wide it is, in pixels. */
  readonly size = model(320);
  readonly min = input(200);
  readonly max = input(600);
  /** What a double click goes back to. */
  readonly defaultSize = input<number>();
  /** The edge to grab: the one towards the rest of the page. */
  readonly edge = input<'start' | 'end'>('end');
  readonly disabled = input(false, { transform: booleanAttribute });
  /** What the edge does, for screen readers: "Resize the filters". */
  readonly label = input.required<string>();
  /** Somebody is done resizing: the moment to remember the size. */
  readonly resized = output<number>();

  protected readonly contentId = inject(UniqueIds).next('ds-resizable-panel');
  protected readonly shownSize = computed(() => this.limit(this.size()));
  protected readonly grabbed = signal<{ x: number; size: number } | null>(null);
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected start(event: PointerEvent): void {
    if (this.disabled() || event.button !== 0) return;
    const handle = event.currentTarget as HTMLElement;
    // Keeps following a pointer that is faster than the edge.
    handle.setPointerCapture?.(event.pointerId);
    this.grabbed.set({ x: event.clientX, size: this.shownSize() });
  }

  protected drag(event: PointerEvent): void {
    const grabbed = this.grabbed();
    if (!grabbed) return;
    const moved = (event.clientX - grabbed.x) * this.outwards();
    this.size.set(this.limit(grabbed.size + moved));
  }

  protected stop(): void {
    if (!this.grabbed()) return;
    this.grabbed.set(null);
    this.resized.emit(this.size());
  }

  protected resizeWithKeys(event: KeyboardEvent): void {
    if (this.disabled()) return;
    const step = KEY_STEP * (event.shiftKey ? 5 : 1) * this.outwards();
    const sizes: Partial<Record<string, number>> = {
      ArrowRight: this.shownSize() + step,
      ArrowLeft: this.shownSize() - step,
      Home: this.min(),
      End: this.max(),
    };
    const size = sizes[event.key];
    if (size === undefined) return;
    event.preventDefault();
    this.finish(size);
  }

  protected reset(): void {
    const size = this.defaultSize();
    if (size !== undefined && !this.disabled()) this.finish(size);
  }

  private finish(size: number): void {
    this.size.set(this.limit(size));
    this.resized.emit(this.size());
  }

  /** 1 when moving to the right makes it wider, -1 when to the left does. */
  private outwards(): 1 | -1 {
    const isRightToLeft = this.element.matches(':dir(rtl)');
    return (this.edge() === 'end') !== isRightToLeft ? 1 : -1;
  }

  private limit(size: number): number {
    return Math.round(Math.max(this.min(), Math.min(this.max(), size)));
  }
}

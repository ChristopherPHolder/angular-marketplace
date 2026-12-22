import { Directive, ElementRef, inject, input, model } from '@angular/core';

/** Turns what is on the pictures while somebody drags across it. */
@Directive({
  selector: '[listing360ViewTurning]',
  host: {
    '[style.touch-action]': '"pan-y"',
    '(pointerdown)': 'hold($event)',
    '(pointermove)': 'turn($event)',
    '(pointerup)': 'release()',
    '(pointercancel)': 'release()',
  },
})
export class View360Turning {
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** How many pictures make it all the way around. */
  readonly listing360ViewTurning = input.required<number>();
  readonly side = model(0);

  private held?: { readonly x: number; readonly side: number };

  protected hold(event: PointerEvent): void {
    event.preventDefault();
    this.held = { x: event.clientX, side: this.side() };
  }

  protected turn(event: PointerEvent): void {
    if (!this.held) return;
    const count = this.listing360ViewTurning();
    const width = this.element.clientWidth || 1;
    const turned = Math.round(((event.clientX - this.held.x) / width) * count);
    this.side.set((((this.held.side - turned) % count) + count) % count);
  }

  protected release(): void {
    this.held = undefined;
  }
}

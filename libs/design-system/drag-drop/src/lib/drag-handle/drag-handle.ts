import {
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { CARRYING, Handle } from '../drop-area/carrying';

/** The button somebody takes a thing by. Give it a name of its own, such as "Move the gallery". */
@Directive({
  selector: '[dsDragHandle]',
  host: {
    type: 'button',
    '[attr.aria-pressed]': 'area.isCarried(this)',
    '[attr.aria-describedby]': 'area.helpId()',
    '[style.cursor]': "area.isCarried(this) ? 'grabbing' : 'grab'",
    // Dragging, not scrolling.
    '[style.touch-action]': "'none'",
    '(pointerdown)': 'area.grab($event, this)',
    '(click)': 'press($event)',
    '(keydown.arrowUp)': 'area.step($event, -1)',
    '(keydown.arrowDown)': 'area.step($event, 1)',
    '(blur)': 'area.leave()',
  },
})
export class DragHandle implements Handle {
  /** What comes along. */
  readonly item = input.required<unknown>({ alias: 'dsDragHandle' });
  /** What it is called while it is on its way, such as "Gallery". */
  readonly name = input.required<string>({ alias: 'dsDragHandleName' });

  protected readonly area = inject(CARRYING);
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    inject(DestroyRef).onDestroy(this.area.addHandle(this));
  }

  /** A real pointer drags instead. */
  protected press(event: MouseEvent): void {
    if (event.detail === 0) this.area.toggle(this);
  }
}

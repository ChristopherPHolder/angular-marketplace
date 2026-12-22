import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { CARRYING, Place } from '../drop-area/carrying';

/**
 * Somewhere something can be put down: a gap between two things, or a box that
 * is still empty when it has something to say. It takes the same room all the
 * time, so nothing jumps when somebody starts to drag.
 */
@Component({
  selector: 'ds-drop-place',
  template: '<ng-content />',
  styleUrl: './drop-place.scss',
  host: {
    '[class.open]': 'area.isOpen(this)',
    '[class.over]': 'area.isOver(this)',
  },
})
export class DropPlace implements Place {
  readonly place = input.required<unknown>();
  /** Such as "Side, after the gallery". */
  readonly name = input.required<string>();

  protected readonly area = inject(CARRYING);
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    inject(DestroyRef).onDestroy(this.area.addPlace(this));
  }
}

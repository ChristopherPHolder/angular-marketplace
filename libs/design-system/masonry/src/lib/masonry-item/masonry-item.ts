import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Masonry } from '../masonry/masonry';

/** As in `masonry.scss`. One pixel would be exact, but browsers limit the number of rows. */
const ROW_HEIGHT = 4;

/** One brick. It measures itself, and takes as many of the wall's thin rows as it is high. */
@Component({
  selector: 'ds-masonry-item',
  template: `<div class="brick" #brick><ng-content /></div>`,
  styleUrl: './masonry-item.scss',
  host: {
    '[attr.role]': 'wall.label() ? "listitem" : null',
    '[style.grid-row-end]': 'rows() ? "span " + rows() : null',
  },
})
export class MasonryItem {
  protected readonly wall = inject(Masonry);
  protected readonly rows = signal(0);
  private readonly brick = viewChild.required<ElementRef<HTMLElement>>('brick');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') return;
      const brick = this.brick().nativeElement;
      const observer = new ResizeObserver(() => {
        this.rows.set(Math.ceil(brick.offsetHeight / ROW_HEIGHT));
        this.wall.packed.set(true);
      });
      observer.observe(brick);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}

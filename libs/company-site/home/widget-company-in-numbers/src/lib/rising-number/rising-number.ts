import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';
import { AmountPipe } from '@marketplace/core/localization/ui';
import { Movement } from '@marketplace/core/motion/ui';

/** How much longer than any other movement of the theme. */
const SLOWER = 6;

/**
 * A number that counts up the first time somebody scrolls to it. The server
 * sends the real one, and whoever asked for less movement never sees another.
 */
@Component({
  selector: 'company-site-rising-number',
  imports: [AmountPipe],
  template: `<span aria-hidden="true">{{
      shown() ?? value() | amount: unit()
    }}</span>
    <span class="read">{{ value() | amount: unit() }}</span>`,
  styles: `
    :host {
      position: relative;
      font-variant-numeric: tabular-nums;
    }
    .read {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
  hostDirectives: [Movement],
})
export class RisingNumber {
  readonly value = input.required<number>();
  readonly unit = input('');

  /** Only while it counts. */
  protected readonly shown = signal<number | undefined>(undefined);

  private readonly movement = inject(Movement);
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.waitUntilSeen());
  }

  private waitUntilSeen(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      this.rise(this.movement.duration() * SLOWER);
    });
    observer.observe(this.element);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private rise(duration: number): void {
    if (!duration) return;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const done = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - done) ** 3;
      this.shown.set(done < 1 ? Math.round(this.value() * eased) : undefined);
      if (done < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    this.destroyRef.onDestroy(() => cancelAnimationFrame(frame));
  }
}

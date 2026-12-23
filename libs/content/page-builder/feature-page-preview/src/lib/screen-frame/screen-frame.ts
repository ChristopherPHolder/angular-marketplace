import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { SafeResourceUrl } from '@angular/platform-browser';

/**
 * A page on a screen of a certain size. It is drawn at that size and then made
 * smaller to fit, so that a computer is a computer also on a phone.
 */
@Component({
  selector: 'content-screen-frame',
  template: `<div
    [style.inline-size.px]="width() * scale()"
    [style.block-size.px]="height() * scale()"
  >
    <iframe
      [src]="address()"
      [title]="name()"
      [style.inline-size.px]="width()"
      [style.block-size.px]="height()"
      [style.scale]="scale()"
    ></iframe>
  </div>`,
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
    }

    div {
      overflow: hidden;
      box-sizing: content-box;
      margin-inline: auto;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-card);
      background: var(--color-background);
    }

    iframe {
      display: block;
      border: 0;
      transform-origin: 0 0;
    }
  `,
})
export class ScreenFrame {
  readonly address = input.required<SafeResourceUrl>();
  readonly name = input.required<string>();
  readonly width = input.required<number>();
  readonly height = input.required<number>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly room = signal<number | undefined>(undefined);
  protected readonly scale = computed(() => {
    const room = this.room();
    return room ? Math.min(1, room / this.width()) : 1;
  });

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(([{ contentRect }]) =>
        // Two for the border.
        this.room.set(contentRect.width - 2),
      );
      observer.observe(this.host.nativeElement);
      destroyed.onDestroy(() => observer.disconnect());
    });
  }
}

import {
  Directive,
  ElementRef,
  Signal,
  afterNextRender,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { Canvas, Drawing } from '@marketplace/core/charts/util';
import { Texts } from '@marketplace/core/localization/util';

/** All a chart has to draw itself: what is on it is decided by its `drawing`. */
export const CHART_TEMPLATE = `
  <core-chart-drawing
    [label]="label()"
    [canvas]="canvas()"
    [drawing]="drawing()"
  />
`;

/** What the server draws, until the browser knows how much room there is. */
const USUAL_WIDTH = 640;
/** Up to here the whole number is easier to read than `9.9K`. */
const LONG = 10_000;

/** What every chart has in common: a name, a size and a way to write numbers. */
@Directive({ host: { '[style.display]': '"block"' } })
export abstract class Chart {
  /** What the chart is about, for people who can't see it. */
  readonly label = input.required<string>();
  /** In pixels. The width is what there is. */
  readonly height = input(280);
  /** How to write the values: `{ style: 'currency', currency: 'EUR' }`. */
  readonly format = input<Intl.NumberFormatOptions>({});

  protected abstract readonly drawing: Signal<Drawing>;

  protected readonly texts = inject(Texts);
  private readonly width = signal(USUAL_WIDTH);
  protected readonly canvas = computed<Canvas>(() => {
    const format = this.format();
    const write = (value: number) => this.texts.number(value, format);
    return {
      width: this.width(),
      height: this.height(),
      write,
      writeShort: (value) =>
        Math.abs(value) < LONG
          ? write(value)
          : this.texts.number(value, {
              ...format,
              notation: 'compact',
              minimumFractionDigits: 0,
              maximumFractionDigits: 1,
            }),
    };
  });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(([{ contentRect }]) => {
        const width = Math.round(contentRect.width);
        if (width > 0) this.width.set(width);
      });
      observer.observe(host);
      destroyed.onDestroy(() => observer.disconnect());
    });
  }
}

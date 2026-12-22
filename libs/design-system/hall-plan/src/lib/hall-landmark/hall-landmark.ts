import { Component, computed, input } from '@angular/core';
import { HallLandmark, cornersOf } from '@marketplace/toolkit/hall-plan';
import { polygon } from '../places/places';

/** The stage, a door or a bar, drawn in meters inside of an `<svg>`. */
@Component({
  // SVG has no elements of our own, so it sits on a group.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[dsHallLandmark]',
  template: `
    <svg:path [class]="landmark().kind" [attr.d]="path()" />
    @if (name()) {
      <svg:text
        [attr.x]="landmark().at.x"
        [attr.y]="landmark().at.y"
        [attr.transform]="turn()"
        [class.large]="isLarge()"
      >
        {{ name() }}
      </svg:text>
    }
  `,
  styles: `
    path {
      fill: var(--color-border);
      stroke: var(--color-text-muted);
      stroke-width: 0.05;
    }

    .stage,
    .screen {
      fill: var(--color-text);
    }

    .pitch {
      fill: color-mix(in srgb, var(--color-success) 25%, var(--color-surface));
    }

    .entrance,
    .exit {
      fill: var(--color-background);
      stroke-dasharray: 0.2 0.12;
    }

    text {
      fill: var(--color-text);
      font-family: var(--font-body);
      font-size: 0.45px;
      text-anchor: middle;
      dominant-baseline: central;
      pointer-events: none;
      user-select: none;
    }

    .stage ~ text,
    .screen ~ text {
      fill: var(--color-background);
    }

    .large {
      font-size: 0.8px;
      font-weight: 600;
    }
  `,
})
export class HallLandmarkDrawing {
  readonly landmark = input.required<HallLandmark>({ alias: 'dsHallLandmark' });
  /** For one without a name of its own, such as "Stage". */
  readonly fallback = input('');

  protected readonly name = computed(
    () => this.landmark().name ?? this.fallback(),
  );
  protected readonly path = computed(() => polygon(cornersOf(this.landmark())));
  protected readonly isLarge = computed(() =>
    ['stage', 'screen', 'pitch'].includes(this.landmark().kind),
  );
  /** Along the longer side, and never upside down. */
  protected readonly turn = computed(() => {
    const { at, angle = 0, outline } = this.landmark();
    const span = (values: readonly number[]) =>
      Math.max(...values) - Math.min(...values);
    const isTall =
      span(outline.map(({ y }) => y)) > span(outline.map(({ x }) => x)) * 1.5;
    const turned = (((angle + (isTall ? 90 : 0)) % 180) + 180) % 180;
    return `rotate(${turned > 90 ? turned - 180 : turned} ${at.x} ${at.y})`;
  });
}

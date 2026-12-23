import { Component, computed, input } from '@angular/core';
import { HallPlan, seatView } from '@marketplace/toolkit/hall-plan';
import { polygon } from '../places/places';

/** How far to the side and down the picture goes. 1 is 45 degrees. */
const SIZE = { width: 1.6, height: 0.9, above: 0.52 };

/**
 * A rough picture of what somebody sees from a seat: the stage as large as it
 * is from there, a person on it, and the heads in front.
 */
@Component({
  selector: 'ds-seat-view',
  template: `
    @if (view(); as view) {
      <svg role="img" [attr.aria-label]="label()" [attr.viewBox]="box">
        @for (surface of surfaces(); track $index) {
          <svg:path
            [attr.class]="view.kind + ' ' + surface.kind"
            [attr.d]="surface.path"
          />
        }
        @if (view.person; as person) {
          <svg:g [attr.transform]="stand()">
            <svg:circle class="person" cy="-1.6" r="0.15" />
            <svg:path
              class="person"
              d="M-0.22 -1.4 H0.22 L0.16 -0.7 L0.13 0 H-0.13 L-0.16 -0.7 Z"
            />
          </svg:g>
        }
        @for (head of view.heads; track $index) {
          <svg:g
            class="head"
            [attr.transform]="
              'translate(' +
              head.x +
              ' ' +
              head.y +
              ') scale(' +
              head.size +
              ')'
            "
          >
            <svg:circle r="1" />
            <svg:path d="M-2.2 4.5 C-2.2 1.4 2.2 1.4 2.2 4.5 V40 H-2.2 Z" />
          </svg:g>
        }
      </svg>
    }
  `,
  styleUrl: './seat-view.scss',
})
export class SeatViewPicture {
  readonly plan = input.required<HallPlan>();
  /** Such as `A/8/14`. */
  readonly placeId = input.required<string>();
  readonly label = input.required<string>();

  protected readonly box = `${-SIZE.width / 2} ${-SIZE.above} ${SIZE.width} ${SIZE.height}`;
  protected readonly view = computed(() =>
    seatView(this.plan(), this.placeId()),
  );
  protected readonly surfaces = computed(() =>
    (this.view()?.surfaces ?? []).map(({ kind, outline }) => ({
      kind,
      path: polygon(outline),
    })),
  );
  /** Drawn in meters, and as tall as somebody looks from there. */
  protected readonly stand = computed(() => {
    const { x = 0, top = 0, foot = 0 } = this.view()?.person ?? {};
    return `translate(${x} ${foot}) scale(${(foot - top) / 1.75})`;
  });
}

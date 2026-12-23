import { Component, computed, input } from '@angular/core';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { HallLandmarkDrawing } from '../hall-landmark/hall-landmark';
import { HallPaint } from '../hall-part/hall-paint';
import { HallPartDrawing } from '../hall-part/hall-part';
import { isOn, partsOn } from '../places/places';

/** A small picture of a hall, such as on a card. Nothing in it can be chosen. */
@Component({
  selector: 'ds-hall-picture',
  imports: [HallPartDrawing, HallLandmarkDrawing],
  template: `
    <svg role="img" [attr.aria-label]="label()" [attr.viewBox]="box()">
      @for (landmark of landmarks(); track landmark.id) {
        <svg:g [dsHallLandmark]="landmark" [letters]="letters()" />
      }
      @for (part of parts(); track part.id) {
        <svg:g [dsHallPart]="part" names="none" [paint]="paint()" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      direction: ltr;
    }

    svg {
      display: block;
      inline-size: 100%;
      block-size: 100%;
    }
  `,
})
export class HallPicture {
  readonly plan = input.required<HallPlan>();
  readonly label = input.required<string>();
  readonly floor = input<string>();
  readonly paint = input<HallPaint>({});

  protected readonly box = computed(
    () => `0 0 ${this.plan().width} ${this.plan().depth}`,
  );
  /** Large enough to be read when the whole hall is as wide as a card. */
  protected readonly letters = computed(
    () => Math.max(this.plan().width, this.plan().depth) / 16,
  );
  protected readonly parts = computed(() => partsOn(this.plan(), this.floor()));
  protected readonly landmarks = computed(() =>
    this.plan().landmarks.filter((one) => isOn(one, this.floor())),
  );
}

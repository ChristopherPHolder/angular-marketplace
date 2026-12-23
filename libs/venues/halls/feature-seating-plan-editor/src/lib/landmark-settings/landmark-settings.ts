import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { HallLandmark, LandmarkKind } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { LANDMARK_NAMES, NumberField } from '@marketplace/venues/halls/ui';

/** A stage, a door, a bar: what it is and how large. */
@Component({
  selector: 'venues-landmark-settings',
  imports: [FormField, NumberField, Select, TextPipe],
  template: `
    <ds-form-field class="wide" [label]="'What it is' | text">
      <select dsSelect [value]="landmark().kind" (valueChange)="become($event)">
        @for (one of kinds; track one.kind) {
          <option [value]="one.kind">{{ one.label | text }}</option>
        }
      </select>
    </ds-form-field>
    @for (side of sides(); track side.name) {
      <venues-number-field
        unit="m"
        [label]="side.label"
        [min]="0.1"
        [max]="200"
        [step]="0.5"
        [value]="side.size"
        (valueChange)="stretch(side.name, $event / side.size)"
      />
    }
  `,
  styleUrl: '../settings.scss',
})
export class LandmarkSettings {
  readonly landmark = input.required<HallLandmark>();

  private readonly draft = inject(PlanDraft);
  protected readonly kinds = Object.entries(LANDMARK_NAMES).map(
    ([kind, label]) => ({ kind: kind as LandmarkKind, label }),
  );
  protected readonly sides = computed(() => {
    const { outline } = this.landmark();
    const span = (values: readonly number[]) =>
      Number((Math.max(...values) - Math.min(...values)).toFixed(2));
    return [
      {
        name: 'x' as const,
        label: 'Width',
        size: span(outline.map(({ x }) => x)),
      },
      {
        name: 'y' as const,
        label: 'Depth',
        size: span(outline.map(({ y }) => y)),
      },
    ];
  });

  protected become(asked: string): void {
    const kind = this.kinds.find((one) => one.kind === asked)?.kind;
    if (kind) this.draft.change<HallLandmark>(this.landmark().id, { kind });
  }

  /** Larger or smaller around its middle. A stage with a runway keeps its shape. */
  protected stretch(side: 'x' | 'y', factor: number): void {
    const { id, outline } = this.landmark();
    this.draft.change<HallLandmark>(
      id,
      {
        outline: outline.map((corner) => ({
          ...corner,
          [side]: Number((corner[side] * factor).toFixed(3)),
        })),
      },
      Date.now(),
    );
  }
}

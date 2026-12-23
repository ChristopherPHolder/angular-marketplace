import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { NumberField } from '@marketplace/venues/halls/ui';
import { PLAN_STEP, PlanThing } from '@marketplace/venues/halls/util';

/** Where something is, to the centimeter, for whoever has measured it. */
@Component({
  selector: 'venues-thing-place',
  imports: [FormField, NumberField, Select, TextPipe],
  template: `
    <venues-number-field
      label="From the left"
      unit="m"
      [step]="step"
      [min]="0"
      [max]="draft.plan().width"
      [value]="thing().at.x"
      (valueChange)="move({ x: $event })"
    />
    <venues-number-field
      label="From the top"
      unit="m"
      [step]="step"
      [min]="0"
      [max]="draft.plan().depth"
      [value]="thing().at.y"
      (valueChange)="move({ y: $event })"
    />
    <venues-number-field
      label="Turned"
      unit="°"
      [step]="5"
      [min]="-180"
      [max]="180"
      [value]="thing().angle ?? 0"
      (valueChange)="draft.change(thing().id, { angle: $event })"
    />
    @if (floors().length > 1) {
      <ds-form-field [label]="'Floor' | text">
        <select
          dsSelect
          [value]="thing().floor ?? ''"
          (valueChange)="
            draft.change(thing().id, { floor: $event || undefined })
          "
        >
          <option value="">{{ 'On every floor' | text }}</option>
          @for (floor of floors(); track floor) {
            <option [value]="floor">{{ floor }}</option>
          }
        </select>
      </ds-form-field>
    }
  `,
  styleUrl: '../settings.scss',
})
export class ThingPlace {
  readonly thing = input.required<PlanThing>();

  protected readonly draft = inject(PlanDraft);
  protected readonly step = PLAN_STEP;
  protected readonly floors = computed(() => this.draft.plan().floors ?? []);

  protected move(to: { readonly x?: number; readonly y?: number }): void {
    const { id, at } = this.thing();
    this.draft.change(id, { at: { ...at, ...to } }, Date.now());
  }
}

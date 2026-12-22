import { Component, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { TagInput } from '@marketplace/design-system/tag-input';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { NumberField } from '@marketplace/venues/halls/ui';
import { setFloors } from '@marketplace/venues/halls/util';

/** The four walls, and the floors above each other. */
@Component({
  selector: 'venues-hall-size',
  imports: [FormField, NumberField, TagInput, TextPipe],
  template: `
    <venues-number-field
      label="Width"
      unit="m"
      [min]="4"
      [max]="300"
      [value]="draft.plan().width"
      (valueChange)="change({ width: $event })"
    />
    <venues-number-field
      label="Depth"
      unit="m"
      [min]="4"
      [max]="300"
      [value]="draft.plan().depth"
      (valueChange)="change({ depth: $event })"
    />
    <ds-form-field
      class="wide"
      [label]="'Floors' | text"
      [help]="'Only when there is more than one, such as a balcony' | text"
    >
      <ds-tag-input
        [label]="'Floors' | text"
        [removeLabel]="'Remove' | text"
        [value]="draft.plan().floors ?? []"
        (valueChange)="build($event)"
      />
    </ds-form-field>
  `,
  styleUrl: '../settings.scss',
})
export class HallSize {
  protected readonly draft = inject(PlanDraft);

  protected change(size: Partial<Pick<HallPlan, 'width' | 'depth'>>): void {
    this.draft.edit((plan) => ({ ...plan, ...size }), Date.now());
  }

  protected build(floors: readonly string[]): void {
    this.draft.edit((plan) => setFloors(plan, floors));
    if (!floors.includes(this.draft.floor() ?? '')) {
      this.draft.floor.set(floors[0]);
    }
  }
}

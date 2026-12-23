import { Component, computed, inject, output } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { HallPicture } from '@marketplace/design-system/hall-plan';
import { HallPlan, capacityOf } from '@marketplace/toolkit/hall-plan';
import { HallsStore } from '@marketplace/venues/halls/data-access';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';

/** For an empty hall: how others look, and what the house already has. */
@Component({
  selector: 'venues-plan-starter',
  imports: [HallPicture, NumberPipe, TextPipe],
  template: `
    <h2>{{ 'What does it look like?' | text }}</h2>
    <ul>
      @for (start of starts(); track start.id) {
        <li>
          <button type="button" (click)="chosen.emit(start.plan)">
            <ds-hall-picture
              label=""
              [plan]="start.plan"
              [floor]="start.plan.floors?.[0]"
            />
            <strong>{{ start.name | text }}</strong>
            <span>{{ start.hint | text }}</span>
            @if (start.capacity) {
              <small>{{
                'Room for {count}' | text: { count: (start.capacity | number) }
              }}</small>
            }
          </button>
        </li>
      }
    </ul>
  `,
  styleUrl: './plan-starter.scss',
})
export class PlanStarter {
  readonly chosen = output<HallPlan>();

  private readonly halls = inject(HallsStore).list(() => ({ pageSize: 6 }));

  protected readonly starts = computed(() => {
    const halls = this.halls.hasValue() ? this.halls.value().items : [];
    return [
      ...PLAN_TEMPLATES.map(({ id, label, hint, plan }) => ({
        id,
        name: label,
        hint,
        plan,
      })),
      ...halls
        .filter(({ plan }) => plan.parts.length)
        .map(({ id, name, city, plan }) => ({ id, name, hint: city, plan })),
    ].map((start) => ({ ...start, capacity: capacityOf(start.plan) }));
  });
}

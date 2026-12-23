import { Component, computed, inject, output } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { capacityIn } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { HallTexts } from '@marketplace/venues/halls/ui';
import { isPart, thingsOf } from '@marketplace/venues/halls/util';

/** Everything on the plan as a list, floor by floor, to find what is small or far away. */
@Component({
  selector: 'venues-plan-outline',
  imports: [NumberPipe, TextPipe],
  template: `
    @for (floor of floors(); track floor.name) {
      @if (floor.name) {
        <h4>{{ floor.name }}</h4>
      }
      <ul>
        @for (thing of floor.things; track thing.id) {
          <li>
            <button
              type="button"
              [attr.aria-pressed]="draft.chosen().has(thing.id)"
              (click)="choose(thing.id, floor.name, $event)"
            >
              <span>{{ thing.name }}</span>
              @if (thing.capacity !== undefined) {
                <small>{{ thing.capacity | number }}</small>
              }
            </button>
          </li>
        } @empty {
          <li class="nothing">{{ 'Nothing here yet' | text }}</li>
        }
      </ul>
    }
  `,
  styleUrl: './plan-outline.scss',
})
export class PlanOutline {
  readonly shown = output<string>();

  protected readonly draft = inject(PlanDraft);
  private readonly texts = inject(HallTexts);

  protected readonly floors = computed(() => {
    const plan = this.draft.plan();
    const things = thingsOf(plan)
      .map((thing) => ({
        id: thing.id,
        floor: thing.floor ?? '',
        name: thing.name ?? (isPart(thing) ? '' : this.nameOf(thing.kind)),
        capacity: isPart(thing) ? capacityIn(thing) : undefined,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
    const everywhere = things.filter(({ floor }) => !floor);
    const floors = (plan.floors ?? []).map((name) => ({
      name,
      things: things.filter(({ floor }) => floor === name),
    }));
    return everywhere.length || !floors.length
      ? [{ name: '', things: everywhere }, ...floors]
      : floors;
  });

  protected choose(id: string, floor: string, event: MouseEvent): void {
    if (floor) this.draft.floor.set(floor);
    if (event.shiftKey || event.metaKey || event.ctrlKey) {
      this.draft.pick(id, true);
    } else {
      this.draft.choose([id]);
    }
    this.shown.emit(id);
  }

  private nameOf(kind: keyof ReturnType<HallTexts['landmarks']>): string {
    return this.texts.landmarks()[kind];
  }
}

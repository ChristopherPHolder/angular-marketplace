import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { numbersOf } from '@marketplace/venues/halls/util';

/** How many people fit, how, and whether there is room for wheelchairs. */
@Component({
  selector: 'venues-hall-numbers',
  imports: [NumberPipe, TextPipe],
  template: `
    <dl>
      @for (fact of facts(); track fact.label) {
        <div [class.main]="$first">
          <dt>{{ fact.label | text }}</dt>
          <dd>{{ fact.value | number }}</dd>
        </div>
      }
    </dl>
    @if (isTight()) {
      <p>
        {{
          'Less than one place of a hundred is for a wheelchair. Many cities ask for more.'
            | text
        }}
      </p>
    }
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }

    dl {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3) calc(var(--space) * 8);
      margin: 0;
    }

    dt {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    dd {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    @container (width < 24rem) {
      dl {
        display: grid;
        gap: calc(var(--space) * 2);
      }

      div {
        display: flex;
        justify-content: space-between;
      }

      dd {
        font-size: 1rem;
      }
    }
  `,
})
export class HallNumbers {
  readonly plan = input.required<HallPlan>();

  private readonly numbers = computed(() => numbersOf(this.plan()));
  protected readonly facts = computed(() => {
    const { capacity, seated, standing, marks } = this.numbers();
    return [
      { label: 'Room for', value: capacity, isAlways: true },
      { label: 'Seated', value: standing ? seated : 0 },
      { label: 'Standing', value: seated ? standing : 0 },
      {
        label: 'For wheelchairs',
        value: marks.wheelchair,
        isAlways: capacity > 0,
      },
      { label: 'For who comes along', value: marks.companion },
      { label: 'Limited view', value: marks['limited-view'] },
      { label: 'Never sold', value: marks.blocked },
    ].filter(({ value, isAlways }) => value || isAlways);
  });
  protected readonly isTight = computed(() => {
    const { capacity, wheelchairShare } = this.numbers();
    return capacity > 0 && wheelchairShare < 1;
  });
}

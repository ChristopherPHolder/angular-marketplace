import { Component, computed, inject, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { StandingPart } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { NumberField } from '@marketplace/venues/halls/ui';
import { areaOf } from '@marketplace/venues/halls/util';

/** More than this on a square meter, and nobody can move any more. */
const FULL = 4;

/** An area to stand in: how many may be there, and whether that is too many. */
@Component({
  selector: 'venues-standing-settings',
  imports: [NumberField, NumberPipe, TextPipe],
  template: `
    <venues-number-field
      label="Room for"
      [min]="1"
      [max]="100000"
      [step]="10"
      [value]="part().capacity"
      (valueChange)="allow($event)"
    />
    <p class="wide" [class.full]="isFull()" role="status">
      {{
        '{area} m², so {people} people on each'
          | text
            : {
                area: (area() | number: { maximumFractionDigits: 0 }),
                people: (density() | number: { maximumFractionDigits: 1 }),
              }
      }}
      @if (isFull()) {
        <br />{{ 'That is too many to be safe.' | text }}
      }
    </p>
  `,
  styleUrl: '../settings.scss',
  styles: `
    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    .full {
      color: var(--color-danger);
    }
  `,
})
export class StandingSettings {
  readonly part = input.required<StandingPart>();

  private readonly draft = inject(PlanDraft);
  protected readonly area = computed(() => areaOf(this.part().outline));
  protected readonly density = computed(
    () => this.part().capacity / Math.max(this.area(), 0.1),
  );
  protected readonly isFull = computed(() => this.density() > FULL);

  protected allow(capacity: number): void {
    this.draft.change<StandingPart>(this.part().id, { capacity }, Date.now());
  }
}

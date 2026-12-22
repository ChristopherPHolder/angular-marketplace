import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { gradeOn, hasColours, readGrade, scaleOf } from '../grade';
import { GradeStep } from '../grade-step/grade-step';
import { OnScalePipe } from '../on-scale-pipe';

/** Next to other listings: dots or colours show at once which one is better. */
@Component({
  selector: 'field-grade-comparison-cell',
  imports: [GradeStep, OnScalePipe],
  template: `
    @if (value() | onScale: attribute(); as grade) {
      @if (isColoured()) {
        <field-grade-step [grade]="grade" [scale]="scale()" />
      } @else {
        {{ grade }}
        <span class="dots" aria-hidden="true">
          @for (step of steps(); track $index) {
            <span [class.filled]="step"></span>
          }
        </span>
      }
    }
  `,
  styles: `
    .dots {
      display: flex;
      gap: var(--space);
      margin-block-start: var(--space);
    }
    .dots span {
      inline-size: 8px;
      block-size: 8px;
      border: 1px solid var(--color-text-muted);
      border-radius: 50%;
    }
    .dots .filled {
      border-color: var(--color-primary);
      background: var(--color-primary);
    }
  `,
})
export class GradeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });

  protected readonly isColoured = computed(() =>
    hasColours(this.attribute().settings),
  );
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  /** All filled for the best grade, one for the lowest. */
  protected readonly steps = computed(() => {
    const scale = this.scale();
    const place = scale.indexOf(gradeOn(scale, this.value()) ?? '');
    return place < 0
      ? []
      : scale.map((_, index) => index < scale.length - place);
  });
}

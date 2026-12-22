import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { hasColours, readGrade, scaleOf } from '../grade';
import { GradeStep } from '../grade-step/grade-step';
import { OnScalePipe } from '../on-scale-pipe';

/** Grade on a card, where there is room for a few letters. */
@Component({
  selector: 'field-grade-card-label',
  imports: [GradeStep, OnScalePipe],
  template: `
    @if (value() | onScale: attribute(); as grade) {
      @if (isColoured()) {
        <field-grade-step [grade]="grade" [scale]="scale()" />
      } @else {
        {{ grade }}
      }
    }
  `,
})
export class GradeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });

  protected readonly isColoured = computed(() =>
    hasColours(this.attribute().settings),
  );
  protected readonly scale = computed(() => scaleOf(this.attribute()));
}
